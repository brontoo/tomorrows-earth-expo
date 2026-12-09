export const BUNDLED_MOTION_SHA256 =
  "d5d5eef956124913bfb0e2a5a02ca31349c1560ab333f5af1f5d4a29a65315c9";
export const BUNDLED_MOTION_PATH = `/book-motion/motion-${BUNDLED_MOTION_SHA256.slice(0, 16)}`;

export const BUNDLED_SOURCES = {
  book: {
    version: "7e-1bc718ef5e77",
    sha256: "96e7635ce959133c36268b0028474f0737932af5dd498977e7a5d1b69a34d11f",
  },
  library: {
    version: "library-83e47f63f8ba623f",
    sha256: "50c3e7391eafffbff908d1bbe9b91c9ccbe7b43d1685e2049f87c51e5efa10aa",
  },
} as const;
