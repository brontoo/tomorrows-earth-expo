// Side camera looking across the dry stream. Units are metres, seconds.
// Reuse the deterministic weather noise and colour math of the upstream camera.
#define CROSSING_CAMERA
#include "wadi.cpp"
#undef CROSSING_CAMERA
namespace crossing {
constexpr int top = 588, rows = 696;
constexpr float xm = 39, zm = 13, ym = 37;
struct Wave {
  float h, foamy, bore, depth;
};
Wave grid[rows][W];
float bank[W], lip[W], phase[W];
Col sum[H - top][W];
void init() {
  setup();
  for (int x = 0; x < W; x++) {
    bank[x] = path(x, {{0, 687},
                       {125, 661},
                       {183, 654},
                       {307, 650},
                       {424, 655},
                       {534, 661},
                       {659, 678},
                       {745, 661},
                       {903, 709},
                       {1043, 687},
                       {1173, 689},
                       {1270, 714},
                       {1350, 684},
                       {1441, 712},
                       {1550, 748},
                       {1617, 705},
                       {1672, 702}}) +
              4 * f(x * .054, 7) + 5 * f(x * .01, 18);
    lip[x] = path(x, {{0, 855},
                      {69, 823},
                      {123, 866},
                      {213, 881},
                      {304, 893},
                      {378, 932},
                      {458, 940},
                      {623, 886},
                      {715, 900},
                      {822, 934},
                      {1251, 949},
                      {1394, 890},
                      {1491, 905},
                      {1533, 841},
                      {1584, 885},
                      {1672, 913}}) +
             6 * f(x * .057, 8);
    phase[x] = f(x * .008, 21);
  }
}
void simulate(float t) {
  float nose = (t - 2.25f) * 5.9f;
// Discharge rises behind a steep irregular bore. Faster in midstream.
#pragma omp parallel for schedule(dynamic, 16)
  for (int j = 0; j < rows; j++) {
    float z = (j - 268) / (2 * zm);
    for (int i = 0; i < W; i++) {
      Wave &w = grid[j][i];
      w = {};
      float x = i / xm, delay = .077f * sq(z - .7), d = nose - x - delay;
      if (d < -2.3)
        continue;
      float age = ramp(0, 53, d), run = d + 1.18 * f(z * .45, t * .55) +
                                        .3 * f(z * 1.7, t * .84) +
                                        .092 * n(z * 8, t * 4);
      if (run < 0)
        continue;
      float wall = ramp(1.95, 0, run);
      float normal = .38 + 1.37 * age;
      float shore = 779 + (bank[i] - 779) * age + phase[i] * 3;
      float edge =
          (856 + z * zm - shore - normal * ym) / zm + .14 * f(3 * x, 2 * z);
      if (edge < -.65)
        continue;
      float u = x - 4.8f * t, v = z + .18 * f(x * .6 - t * 1.5, z * .63) +
                                  .07 * n(x * 2 - t * 6, z * 1.53);
      u += .46 * f(.38 * u, .47 * z) + .07 * n(1.7 * u, 2 * z) +
           .26 * sin(z * .7);
      float bar = f(x * .77, z * .88);
      float wakes = ramp(.3, 1.32, bar) + ramp(1.45, 0, edge);
      float longwave = f(.64 * u, v * .96) + .6 * n(x * .6 - 2.41 * t, z * .87);
      float rollers = f(1.56 * u - .7 * v, 1.91 * v + u * .3);
      float chop = f(4.52 * u - .7 * v, 6.8 * v + u * .8);
      float grit = n(13 * u + 3 * v, 16 * v - 2 * u) + .4 * n(25 * u, 28 * v);
      float swell = .134 * longwave + .079 * rollers + .034 * chop +
                    .008 * grit + .061 * bar;
      float crest = .27 * wall + .12 * wakes;
      float h = (normal + crest + swell * (1 + .62 * wall + .65 * wakes)) *
                ramp(0, .65, run);
      float white = .6 * rollers + .31 * longwave + .5 * chop + .37 * grit +
                    .41 * wakes + .79 * wall + .28 * bar;
      float streak =
          ramp(.42, 1.38, f(2.43 * u, 6.6 * v) + .25 * chop + .2 * grit);
      w = {h, sat(.76 * ramp(.25, 1.65, white) + .31 * streak + .24 * wall),
           wall, edge};
    }
  }
#pragma omp parallel for schedule(dynamic, 24)
  for (int i = 0; i < W; i++) {
    for (int k = top; k < H; k++) {
      auto a = base[k][i];
      frame[k][i] = {float(a.r), float(a.g), float(a.b)};
    }
    int prev = 0;
    Col old{};
    for (int j = 1; j < rows - 1; j++) {
      auto a = grid[j][i];
      if (a.h <= 0) {
        prev = 0;
        continue;
      }
      float z = (j - 268) / (zm * 2), yy = 856 + z * zm - a.h * ym;
      int y = floor(yy);
      if (y < top)
        continue;
      float nx =
          (grid[j][max(0, i - 1)].h - grid[j][min(W - 1, i + 1)].h) * xm * .5;
      float nz = (grid[j - 1][i].h - grid[j + 1][i].h) * zm;
      float ny = 1 / sqrtf(1 + nx * nx + nz * nz);
      nx *= ny;
      nz *= ny;
      float view = sat(ny * .33 + nz * .944),
            sky = ramp(-.14, .39, 2 * view * ny - .33);
      float glint = sq(sq(sq(sq(sat(.51 * nx + .74 * ny + .437 * nz)))));
      float low =
          sat(.235 + .37 * ny + .31 * nx - .17 * nz + .46 * (a.h - .99));
      Col silt = mix({45, 32, 25}, {143, 91, 52}, low);
      Col reflection = mix({57, 48, 40}, {179, 202, 219}, sky);
      float fresnel = .066 + .93 * sq(sq(1 - view)) * (1 - view);
      Col c = mix(silt, reflection,
                  sat(fresnel * .9 + .13 * sky + .14 * ramp(.84, 1, ny))) +
              Col{255, 220, 169} * (.67 * glint);
      Col foam = mix({129, 96, 74}, {255, 245, 218},
                     sat(.075 + .68 * ny + .22 * nx + .21 * a.h));
      c = mix(c, foam, a.foamy);
      float bankY = lerp(779.f + 3 * phase[i], bank[i],
                         ramp(0, 53, nose - i / xm - .077 * sq(z - .7)));
      int start = prev ? min(y, prev) : y, end = prev ? max(y, prev) : y;
      for (int k = max(top, start); k <= min(H - 1, end); k++) {
        float rough = 3 * n(.13 * i, .16 * k) + 1.6 * n(.5 * i, .44 * k);
        float dist = k - bankY + rough;
        float rock = lip[i] + ramp(0, 28, nose - i / xm) * 110 - k + rough;
        float aMix = ramp(-2, 1, dist) * ramp(-2, 1, rock) * ramp(0, .09, a.h);
        if (aMix <= 0)
          continue;
        Col value = prev == y || !prev
                        ? c
                        : mix(old, c, sat(float(k - prev) / (y - prev)));
        value = value * (.97 + .091 * n(.53 * i - t * 6, .41 * k - t * 2));
        if (dist < 8)
          value = mix(value, foam, .32);
        frame[k][i] = mix(frame[k][i], value, aMix);
      }
      prev = y;
      old = c;
    }
  }
  // Fine ballistic droplets are born on breaking waves, fall back under
  // gravity.
  mt19937 rng(221);
  uniform_real_distribution<float> U(0, 1);
  for (int k = 0; k < 19500; k++) {
    float dt = fmod(t + U(rng) * .46, .46), z = U(rng) * 13.4 - 6.2;
    float x =
        (k < 5400 ? nose - .077 * sq(z - .7) - U(rng) * 1.65 : U(rng) * 43);
    float vx = U(rng) * 3 + 1.3, vy = U(rng) * 2.84 + .77, vz = U(rng) * 2 - 1;
    int i = int(x * xm), j = int(z * zm * 2 + 268);
    if (i < 0 || i >= W)
      continue;
    auto a = grid[j][i];
    if (a.h <= 0 || a.foamy < .55)
      continue;
    float altitude = dt * (vy - 4.905 * dt);
    if (altitude < 0)
      continue;
    float sy = 856 + (z + vz * dt) * zm - (a.h + altitude) * ym;
    if (sy < top + 3 || sy >= H - 3 || sy < bank[i] - 23 || sy > lip[i] + 100)
      continue;
    line(i + xm * vx * dt, sy, vx * .27, (9.81 * dt - vy) * .3, {244, 228, 195},
         .55 * a.foamy);
  }
}
void expose(float t, int samples) {
  for (int q = 0; q < samples; q++) {
    simulate(t + ((q + .5f) / samples - .5f) * .019f);
#pragma omp parallel for
    for (int y = top; y < H; y++)
      for (int i = 0; i < W; i++) {
        Col c = frame[y][i];
        auto &s = sum[y - top][i];
        s = q ? s + c : c;
        if (q == samples - 1) {
          auto toByte = [&](float x) {
            return static_cast<unsigned char>(sat(x / (255 * samples)) * 255 +
                                              .5f);
          };
          out[y][i] = {toByte(s.r), toByte(s.g), toByte(s.b)};
        }
      }
  }
  fwrite(out[top], 3, W * (H - top), stdout);
}
} // namespace crossing
int main(int argc, char **argv) {
  if (fread(base, 3, W * H, stdin) != W * H)
    return 1;
  crossing::init();
  if (argc > 1)
    for (int k = 1; k < argc; k++)
      crossing::expose(atof(argv[k]), 2);
  else
    for (int i = 0; i < 18 * 25; i++)
      crossing::expose(i / 25.f, i < 55 ? 1 : 2);
}
