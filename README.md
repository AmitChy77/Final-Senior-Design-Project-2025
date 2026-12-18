# UR-ROBOTish · Vision-guided six-axis sorting arm

Northern Illinois University · Mechanical Engineering · Senior design 2024–2025

[Interactive project site](https://amitchy77.github.io/Final-Senior-Design-Project-2025/) · [Download interactive HTML](https://github.com/AmitChy77/Final-Senior-Design-Project-2025/raw/refs/heads/main/index.html) · [Demo video](https://youtu.be/0eG_HPvna9Y) · [Team poster](CURE-Poster%2048X36.pptx) · [SolidWorks files](UR%20ROBOTish/)

<p align="center"><img src="docs/arm.webp" height="235" alt="Assembled prototype"> &nbsp; <img src="docs/cad.png" height="235" alt="CAD model"> &nbsp; <img src="docs/analysis.png" height="215" alt="ANSYS velocity analysis"></p>

Our team built a six-axis arm that uses a wrist-mounted USB camera to locate and sort red, green and blue blocks. The prototype combines 3D-printed PLA links, a Raspberry Pi 4 and a Pololu Maestro servo controller.

## How it works

1. Capture and flip a camera frame, then convert it to HSV in OpenCV.
2. Locate the colored block and calculate joint targets using inverse kinematics.
3. Move the gripper to the block using PD position control, pick it up and transfer it to the selected destination.

![Color segmentation examples](docs/blocks.png)

## Tests

- Color recognition was correct in 30 of 30 trials under optimal lighting. Red detection was sensitive to lighting and background.
- We tested the assembled arm with a 500 g payload.
- We measured individual servo angles with a protractor. The [poster](CURE-Poster%2048X36.pptx) reports the results and engineering analysis.

## Explore the design

Download the [CAD directory](UR%20ROBOTish/) with its assembly and part files together to preserve SolidWorks references. The [original demonstration](Senior%20Design%20Demo%20Video.mov) is also available in this repository.

**Team** · Amit Chaudhary, Harshil Kaneria and Kenneth Kramer  
**Faculty mentor** · Dr. Ji-Chul Ryu
