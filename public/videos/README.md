# 360° video source

Place the original equirectangular video here as `drone-360.mp4` to use it during
local development. The recommended delivery format is an H.264 MP4 with a 2:1
equirectangular frame and the `faststart` flag enabled.

Large MP4 and WebM files in this directory are ignored by Git. The deployed site
uses a CORS-enabled Cloudflare R2 URL by default; set `PUBLIC_360_VIDEO_URL` to
replace it without changing the source code.
