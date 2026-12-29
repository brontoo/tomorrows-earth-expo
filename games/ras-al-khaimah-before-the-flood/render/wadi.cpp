// Before the Flood • time in seconds, geometry in metres. The monitor is fixed
// on high ground. Build with -fopenmp -O3 -ffast-math. Input is an uncompressed
// RGB plate, output RGB24.
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <random>
#include <vector>
using namespace std;
constexpr int W = 1672, H = 940, D = 1360, N = 512, Y0 = 420;
constexpr float focal = 1240, cam = 4;
struct Col {
  float r, g, b;
  Col operator+(Col a) const { return {r + a.r, g + a.g, b + a.b}; }
  Col operator*(float s) const { return {r * s, g * s, b * s}; }
};
struct Byte {
  unsigned char r, g, b;
};
Byte base[H][W], out[H][W];
Col frame[H][W];
float noises[N + 1][N + 1], timeS, storm, front, light, skyLine[W];
inline float sq(float x) { return x * x; }
inline float sat(float a) { return max(0.f, min(1.f, a)); }
inline float smooth(float a) {
  a = sat(a);
  return a * a * (3 - 2 * a);
}
inline float ramp(float a, float b, float x) {
  return smooth((x - a) / (b - a));
}
inline float lerp(float a, float b, float t) { return a + t * (b - a); }
inline Col mix(Col a, Col b, float t) { return a * (1 - t) + b * t; }
inline float n(float x, float y) {
  int i = floorf(x), j = floorf(y);
  float u = smooth(x - i), v = smooth(y - j);
  i &= N - 1;
  j &= N - 1;
  return lerp(lerp(noises[j][i], noises[j][i + 1], u),
              lerp(noises[j + 1][i], noises[j + 1][i + 1], u), v);
}
inline float f(float x, float y) {
  return n(x, y) + 0.5f * n(1.68 * x + 1.28 * y, 1.68 * y - 1.28 * x) +
         0.25f * n(2.9 * x - 3.4 * y, 3.4 * x + 2.9 * y);
}
struct Pt {
  float x, y;
};
float path(float x, initializer_list<Pt> knots) {
  auto a = knots.begin();
  while (a + 1 != knots.end() && x > (a + 1)->x)
    a++;
  if (a + 1 == knots.end())
    return a->y;
  return lerp(a->y, (a + 1)->y, sat((x - a->x) / ((a + 1)->x - a->x)));
}
struct Row {
  float z, scale, left, right;
};
Row bed[D];
void setup() {
  mt19937 rng(56219);
  uniform_real_distribution<float> r(-1, 1);
  for (int j = 0; j < N; j++)
    for (int i = 0; i < N; i++)
      noises[j][i] = r(rng);
  for (int i = 0; i <= N; i++) {
    noises[N][i] = noises[0][i % N];
    noises[i][N] = noises[i % N][0];
  }
  for (int i = 0; i < W; i++) {
    skyLine[i] = path(
        i, {{0, -22},    {84, -4},    {145, 27},   {217, 81},   {263, 107},
            {312, 123},  {351, 102},  {399, 126},  {468, 150},  {536, 251},
            {567, 267},  {620, 294},  {646, 335},  {700, 362},  {744, 314},
            {786, 315},  {809, 298},  {853, 287},  {912, 258},  {961, 220},
            {982, 219},  {1019, 212}, {1047, 213}, {1063, 234}, {1119, 227},
            {1158, 203}, {1198, 210}, {1287, 165}, {1360, 137}, {1414, 110},
            {1520, 84},  {1556, 82},  {1606, 105}, {1672, 89}});
  }
  for (int j = 473; j < D; j++) {
    float z = focal * cam / (j - Y0), s = z / focal;
    float l = path(j, {{473, 830},
                       {484, 808},
                       {497, 768},
                       {514, 710},
                       {528, 673},
                       {544, 672},
                       {557, 603},
                       {578, 535},
                       {591, 421},
                       {610, 389},
                       {635, 269},
                       {653, 224},
                       {685, 159},
                       {720, 110},
                       {760, 48},
                       {950, -350},
                       {1360, -1090}});
    float rgt = path(j, {{473, 874},
                         {485, 896},
                         {504, 860},
                         {516, 920},
                         {534, 962},
                         {547, 995},
                         {566, 1054},
                         {583, 1040},
                         {601, 1118},
                         {612, 1234},
                         {637, 1270},
                         {655, 1291},
                         {677, 1372},
                         {702, 1420},
                         {730, 1477},
                         {746, 1576},
                         {786, 1689},
                         {950, 2030},
                         {1360, 2800}});
    bed[j] = {z, s, (l - W / 2) * s, (rgt - W / 2) * s};
  }
}

void line(float x, float y, float dx, float dy, Col c, float a) {
  int steps = max(1, int(max(abs(dx), abs(dy))));
  for (int k = 0; k <= steps; k++) {
    float xx = x + dx * k / steps, yy = y + dy * k / steps;
    int i = int(xx), j = int(yy);
    if (i < 0 || i >= W - 1 || j < 0 || j >= H - 1)
      continue;
    float u = xx - i, v = yy - j;
    frame[j][i] = mix(frame[j][i], c, a * (1 - u) * (1 - v));
    frame[j][i + 1] = mix(frame[j][i + 1], c, a * u * (1 - v));
    frame[j + 1][i] = mix(frame[j + 1][i], c, a * (1 - u) * v);
    frame[j + 1][i + 1] = mix(frame[j + 1][i + 1], c, a * u * v);
  }
}
#ifndef CROSSING_CAMERA
void lightning(float x, float y, float slope, int length, float power,
               int seed) {
  mt19937 rng(seed);
  normal_distribution<float> r;
  for (int i = 0; i < length; i++) {
    float a = x + slope * 2 + r(rng) * 2.25, b = y + 1.9 + r(rng) * .86;
    if (a <= 1 || a >= W - 2 || b >= skyLine[int(a)] - 3)
      break;
    if (power > .6 && i > 4 && rng() % 11 == 1)
      lightning(a, b, r(rng) * 1.3, 6 + rng() % 24, power * .33, rng());
    for (int k = -8; k <= 8; k++)
      line(x + k, y, a - x, b - y, {230, 237, 255},
           power * light * (k ? .11 / (1 + .2 * k * k) : .92));
    x = a;
    y = b;
  }
}
void weather() {
  float t = timeS;
#pragma omp parallel for schedule(dynamic, 16)
  for (int y = 0; y < H; y++)
    for (int x = 0; x < W; x++) {
      Byte p = base[y][x];
      float mist = 0;
      float dx = x - 702, dy = y - 242;
      float depth = sat(1.2f - sq(dx * .00132f) - sq(dy * .00265f));
      float glow = .52 * light * expf(-sq(dx * .004f) - sq(dy * .006f));
      float lum = 1 - .245 * storm + .072 * light;
      if (y < 472) {
        float cloud = ramp(-4, 18, skyLine[x] - y);
        float density = f(.0056 * x - .24 * t, .008 * y + .045 * t);
        float shifting = f(.014 * x - .38 * t, .021 * y + .1 * t);
        float flow = sat(.27f + .29f * density + .20f * shifting +
                         .05f * n(x * .04f - t * .58f, y * .06f + t * .15f));
        float shaft = f(.027 * x - .005 * y - .27 * t, .002 * y - .084 * t);
        float fall = ramp(167, 278, y + 26 * density) * ramp(490, 335, y);
        mist = (.04 + .24 * storm + .165 * shaft) * fall * depth *
               ramp(0, 4, t) * ramp(-142, 0, skyLine[x] - y);
        lum += cloud * (.115 * density + .031 * shifting - .24 * storm) +
               .2 * glow;
        mist += cloud * flow * (.28f + .18f * storm) * ramp(380, 130, y);
      }
      if (y >= 473)
        lum *= 1 - .07 * storm;
      Col c = {p.r * lum * (1 - .10f * storm), p.g * lum * (1 - .018f * storm),
               p.b * lum * (1 + .075f * storm)};
      c = mix(c, {116, 134, 153}, sat(.108f * storm * depth + mist));
      c = c + Col{85, 102, 154} * glow;
      frame[y][x] = c;
    }
  if (light > 0)
    lightning(706, 192, -.21, 85, 1, 248);
}
struct Surface {
  float h, y, foam, occlusion, water, tip;
};
Surface surf[D][W];
float upstream[W], shore[H][W];
void cover() {
  for (int y = 0; y < H; y++) {
    float a =
        path(y, {{0, 841},   {474, 835}, {484, 799}, {497, 750}, {507, 697},
                 {525, 680}, {541, 623}, {553, 555}, {562, 499}, {575, 459},
                 {581, 386}, {589, 360}, {595, 293}, {606, 270}, {621, 276},
                 {644, 225}, {665, 228}, {691, 199}, {706, 205}, {723, 231},
                 {742, 260}, {760, 249}, {795, 236}, {841, 228}, {878, 222},
                 {940, 201}});
    float b = path(y, {{0, 841},    {474, 873},       {488, 890},  {500, 896},
                       {519, 972},  {536, 1028},      {552, 1100}, {570, 1118},
                       {581, 1215}, {601, 1261},      {625, 1352}, {646, 1340},
                       {667, 1352}, {698, 1347},      {719, 1383}, {730, 1422},
                       {743, 1513}, {732 + 20, 1549}, {779, 1563}, {790, 1617},
                       {820, 1672}, {940, 1700}});
    for (int x = 0; x < W; x++) {
      float k = min(x - a, b - x);
      shore[y][x] = ramp(
          0, 2, k + f(x * .045f, y * .068f) * 5 + 2 * n(x * .27f, y * .22f));
    }
  }
}
void water() {
  float t = timeS;
  // Irregular bore followed by a growing discharge. A narrow first pulse opens
  // into the flood plain.
  int start = 473,
      end = min(D - 2, int(Y0 + focal * cam / max(4.f, front - 6.f)));
  if (end < start)
    return;
#pragma omp parallel for schedule(dynamic, 8)
  for (int j = start; j <= end; j++) {
    Row row = bed[j];
    float z = row.z;
    for (int i = 0; i < W; i++) {
      Surface &o = surf[j][i];
      o.water = 0;
      float x = (i - W / 2) * row.scale;
      float side = min(x - row.left, row.right - x);
      if (side < -.28)
        continue;
      float distance = z - front;
      float bank = .065 * f(5 * x, 5 * z) + .095 * f(1.9 * x, 2 * z);
      float ahead = distance + 1.03 * f(.43 * x, .45 * t) +
                    .23 * f(2 * x, t * 1.13) + .068f * n(9 * x, 4 * t) -
                    max(0.f, 2.44f - side) * 2.5f;
      if (ahead <= -.45)
        continue;
      float fl = ramp(-.35, 1.15, ahead);
      float age = ramp(0, 22, distance);
      float span = (1 - age) * .95f;
      float edge = side - span + bank;
      if (edge < -.09)
        continue;
      float flow = t * 5.4f;
      // Displaced 3D surface. Short, advected waves steepen over submerged
      // gravel bars.
      float u = x + .26f * f(x * .58, z * .5 + flow * .47) +
                .042f * n(x * 1.7, z * 2 + t * 5);
      float v = z + flow + .21 * f(x * .55, z * .65 + flow * .48) +
                .3 * n(x * .56, t * .7);
      float bar = f(x * .62, z * .62);
      float back = f(.84 * u + t * .13, .98 * v);
      float micro =
          n(11 * u + 2 * v, 13 * v - 2 * u) + .53f * n(22 * u, 27 * v);
      float chop = f(3.7 * u - .7 * v, 5.4 * v + u) + micro * .27f;
      float swell = bar * .105f + back * .081f + chop * .038f +
                    .143f * n(.45 * x, .62 * z + flow * .36) +
                    .078f * n(x * .84f - .2f * t, z * .47f + flow * .55f);
      float tip = ramp(2.1f, .0f, ahead);
      float rapid = sat((bar + .35f) * .8f);
      float crash = tip + .62f * ramp(1.15f, .2f, edge) + rapid * .47f;
      float cap =
          smooth(.6f * (back + .43f * chop + .33f * bar + .41f * crash - .1f));
      float h = (.36f + .45f * age + .145f * tip +
                 swell * (.81f + crash * .4f) + .052f * cap + .004f * micro) *
                fl * ramp(473, 507, j);
      h = max(0.f, h);
      float bubbles = .35 * n(u * 36, v * 39) + .17 * n(u * 73, v * 76);
      float froth = sat(.54f * (cap * 1.33f + crash * .79f + chop * .52f +
                                .51f * micro + bubbles + .14f * bar - .7f));
      float lines = f((u + .046 * chop) * 6, v * 3);
      float streak = ramp(.53, 1.28, lines + .18 * micro + bubbles * .4f);
      o = {h,
           j - h / row.scale,
           sat(froth + streak * .48f + tip * .17f),
           swell,
           sat((edge + .09f) * 18) * sat(fl * 11),
           tip};
    }
  }
#pragma omp parallel for schedule(dynamic, 24)
  for (int i = 1; i < W - 1; i++) {
    float rx = (i - W / 2) / focal;
    int first = H, last = 0;
    Col old{};
    float prev = 0;
    for (int j = start + 1; j <= end; j++) {
      Surface &a = surf[j][i];
      if (a.water <= 0)
        continue;
      Row r = bed[j];
      float proj = a.y;
      int y = int(proj);
      if (y > H + 65) {
        prev = proj;
        old = {100, 77, 56};
        continue;
      }
      bool border = j == start + 1 || !surf[j - 1][i].water;
      float dhx = 0, dhz = 0;
      if (surf[j][i - 1].water && surf[j][i + 1].water)
        dhx = (surf[j][i + 1].h - surf[j][i - 1].h) * .5f / r.scale;
      if (!border)
        dhz = (surf[j - 1][i].h - a.h) / (bed[j - 1].z - r.z) - rx * dhx;
      float ny = 1 / sqrtf(1 + sq(dhx) + sq(dhz)), nx = -dhx * ny,
            nz = -dhz * ny;
      float vy = (proj - Y0) / focal;
      float ndv = sat((-rx * nx + ny * vy - nz) / sqrtf(1 + rx * rx + vy * vy));
      float ry = 2 * ndv * ny - vy;
      float sky = ramp(.04, .32, ry);
      float sparkle =
          ramp(.73f, .99f, ny) * sky *
          ramp(-.85f, .98f, n(rx * r.z * 1.08f, r.z * 1.7f + t * 7.6f));
      float fres = .068 + .92 * sq(sq(1 - ndv)) * (1 - ndv);
      float diffuse = sat(.64f * nx + ny * .71f + .25f * nz);
      float low = sat(.36f + 1.74f * a.occlusion + .42f * diffuse);
      float spec = sat((nx * .42 + ny * .75 - nz * .51) * .992);
      spec = sq(spec);
      spec = sq(spec);
      spec = sq(spec);
      spec = sq(spec);
      spec = sq(spec);
      float sun = spec * .58f * (1 - .6f * storm);
      Col silt = mix({49, 31, 21}, {149, 102, 60}, low);
      Col reflection =
          mix({58, 52, 48}, {194, 211, 230}, sky) + Col{76, 85, 110} * light;
      Col c = mix(silt, reflection,
                  sat(fres * 1.14f + .12f * sky + sparkle * .53f)) +
              Col{255, 228, 187} * sun;
      Col foam = mix({116, 88, 67}, {250, 233, 203},
                     sat(.12f + .57f * ny + a.occlusion * 1.6f));
      c = mix(c, foam, sat(a.foam * 1.23f)) *
          (.97f - .16f * storm + .09f * light);
      c = mix(c, {117, 130, 143}, .48f * ramp(648, 464, proj));
      int lo = border ? y : min(y, int(prev)),
          hi = border ? y : max(y, int(prev));
      if (j < end && !surf[j + 1][i].water && a.tip > .2f)
        hi = max(hi, min(j, y + 12));
      for (int k = max(0, lo); k <= min(hi, H - 1); k++) {
        float alpha = shore[k][i] * a.water;
        if (alpha < .01)
          continue;
        float factor = border || abs(proj - prev) < .02f
                           ? 1.f
                           : sat((k + .5f - prev) / (proj - prev));
        Col cc = mix(old, c, factor);
        if (a.tip > .15f)
          cc = mix(cc, foam * .92f, a.tip * .11f);
        float spray = n(.31f * i + 0.6 * t, k * .38f - t * 8);
        cc = cc * (1 + .09f * spray);
        if (a.tip > .1f)
          cc = cc * (1 - .13f * a.tip + .14f * a.tip * spray);
        float edge = shore[k][max(0, i - 28)] * shore[k][min(W - 1, i + 28)] *
                     shore[max(0, k - 19)][i];
        if (edge < .99f) {
          float thrash =
              sat(.2f + .78f * n(i * .053f - t * 1.7f, k * .088f - t * 3.9f) +
                  .32f * spray);
          cc = mix(cc * .72f, Col{205, 181, 148},
                   thrash * sat(.36f + 1.5f * a.occlusion));
        }
        if (k > 522)
          cc = cc * (.87f + .13f * sat(1.45f - abs(i - 826) * .0025f));
        frame[k][i] = mix(frame[k][i], cc, alpha);
        first = min(first, k);
        last = max(last, k);
      }
      old = c;
      prev = proj;
    }
    upstream[i] = first;
    if (last > 480 && last < H - 1 && front > 6) {
      for (int k = last + 1;
           k <= min(last + 1 + int(.075f * (last - Y0)), H - 1); k++) {
        frame[k][i] =
            frame[k][i] * (1.f - .37f * ramp(.075f * (last - Y0), 0, k - last));
      }
    }
  }
  // Spray follows ballistic arcs after breaking waves. World-space source
  // positions.
  mt19937 rng(79);
  uniform_real_distribution<float> U(0, 1);
  for (int k = 0; k < 63000; k++) {
    float q = U(rng) * 15.4f - 7.7f, cycle = U(rng) * .32f + .25f;
    float b = t + U(rng) * cycle;
    float dt = fmod(b, cycle);
    float z = front + 6.85f * dt + U(rng) * 2.6f - 1.3f + sq(q / 6.f) * 1.3f;
    if (k > 24500)
      z = U(rng) * 23 + 5;
    float vx = (U(rng) - .5f) * 4, vy = U(rng) * 3.2f + .5f,
          vz = U(rng) * 4 + 3.7f;
    float speed = 1 / float(max(.01f, z));
    int x = W / 2 + q * focal * speed, y = Y0 + cam * focal * speed;
    if (x < 1 || x >= W - 1 || y < start || y > end || !surf[y][x].water)
      continue;
    Surface a = surf[y][x];
    if (a.foam < .45f && a.tip < .35f)
      continue;
    float py = a.h + dt * (vy - dt * 4.905f);
    if (py < a.h - .03 || z - vz * dt < 5)
      continue;
    float sc = focal / (z - vz * dt), xx = W / 2 + (q + vx * dt) * sc,
          yy = Y0 + (cam - py) * sc;
    if (yy > H - 2 || yy < 0 || xx < 0 || xx >= W - 2)
      continue;
    if (yy < upstream[int(xx)] - 32 && x > 265 && x < 1345)
      continue;
    line(xx, yy, vx * sc * .005f, (9.81f * dt - vy + .22f * vz) * sc * .005f,
         {223, 211, 195}, min(.86f, .008f * sc) * (.2f + U(rng) * .8f));
  }
}
void rain() {
  mt19937 rng(101);
  uniform_real_distribution<float> R(0, 1);
  float wet = ramp(6.4, 13, timeS);
  for (int i = 0; i < 7900 * wet; i++) {
    float d = R(rng), speed = 270 + 1860 * sq(d);
    float x = fmodf(R(rng) * W + timeS * speed * .205f, W),
          y = fmodf(R(rng) * (H + 60) + timeS * speed, H + 60) - 42;
    float l = speed * .012;
    line(x, y, l * .205f, l, {191, 205, 220}, (.036f + .12f * d * d * d) * wet);
  }
}
void render(float t) {
  timeS = t;
  storm = ramp(.2, 11, t);
  front = 82.f - (t - 3.15f) * 6.85f;
  light = ramp(.115, 0, abs(t - 2.62f)) + .33 * ramp(.11, 0, abs(t - 2.82f));
  weather();
  water();
  // Filter the projected surface across subpixel ripples.
  if (t > 3) {
    static Col blur[H][W];
#pragma omp parallel for
    for (int y = 454; y < H - 1; y++)
      for (int x = 1; x < W - 1; x++)
        if (y >= upstream[x] - 2)
          blur[y][x] =
              (frame[y][x - 1] + frame[y][x + 1] + frame[y][x] * 2.2f) *
              (1 / 4.2f);
#pragma omp parallel for
    for (int y = 455; y < H - 2; y++)
      for (int x = 1; x < W - 1; x++)
        if (y >= upstream[x])
          frame[y][x] = (blur[y - 1][x] + blur[y + 1][x] + blur[y][x] * 1.4f) *
                        (1 / 3.4f);
  }
  rain();
}
Col firstPass[H][W], secondPass[H][W];
void expose(float t) {
  // Three temporal samples for a 154 degree virtual shutter.
  render(t);
  if (t > 4) {
    copy_n(frame[0], H * W, firstPass[0]);
    render(t - .009);
    copy_n(frame[0], H * W, secondPass[0]);
    render(t + .009);
  }
#pragma omp parallel for
  for (int y = 0; y < H; y++)
    for (int x = 0; x < W; x++) {
      auto c =
          t > 4 ? (frame[y][x] + firstPass[y][x] + secondPass[y][x]) * (1 / 3.f)
                : frame[y][x];
      out[y][x] = {(unsigned char)min(255.f, c.r),
                   (unsigned char)min(255.f, c.g),
                   (unsigned char)min(255.f, c.b)};
    }
  fwrite(out, 1, sizeof(out), stdout);
}
int main(int argc, char **argv) {
  if (fread(base, 1, sizeof(base), stdin) != sizeof(base))
    return 1;
  setup();
  cover();
  if (argc == 2) {
    expose(atof(argv[1]));
    return 0;
  }
  int from = argc > 2 ? atoi(argv[1]) : 0, to = argc > 2 ? atoi(argv[2]) : 432;
  for (int i = from; i < to; i++)
    expose(i / 24.f);
}
#endif
