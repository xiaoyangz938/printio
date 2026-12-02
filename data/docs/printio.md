# PrintIO

**One-step 3D-printed mechanical transmission that turns physical input into camera-readable visual output — no sensors, wires, or assembly inside the object.**

![PrintIO fabrication and applications: (a) one-step printing of an interactive object; (b–e) an interactive rabbit, a camera-tracked blaster, a VR steering wheel, and an AR creature catcher.](/media/images/docs/figures/toutu.png)

## Abstract

Conventional physical interfaces typically rely on sensors, circuits, controllers, and post-fabrication electronic assembly to connect user actions to digital systems, introducing additional fabrication and integration burdens for personal fabrication. We present PrintIO, a digital fabrication approach that uses one-step 3D-printed mechanical transmission to bridge physical input and visual output. PrintIO uses internal mechanical structures to transmit and transform physical inputs such as pressing, sliding, and rotating, and to drive corresponding changes in visual output that can be directly read by external devices. To support diverse interaction requirements, we develop a set of composable mechanical I/O primitives for different forms and directions of input, mechanical transmission, and visual-state mapping, together with a computational design workflow for structure composition, connection, motion validation, and fabrication generation. We further characterize PrintIO's fabrication, mechanical transmission, and visual readout capabilities, and demonstrate its design potential through applications across different devices and interaction scenarios.

## Introduction

### The problem

Personal fabrication makes it easy to print the *form* of a physical interface, and printed springs, joints, and metamaterials can even give it working mechanisms. But making that object *readable by a computer* usually still means adding a separate layer: sensors, circuits, soldering, wiring, programming, and assembly.

Cameras offer a way around this. They are already built into phones, laptops, and headsets, and printed geometry, color, and patterns can carry machine-readable information. Yet tracking an object or marker directly ties every input to what the camera can see — controls on the back, the side, or under the user's hand become hard to read.

### The question

> Can one-step 3D printing fabricate not only the physical interface, but the complete interaction chain that turns physical input into machine-readable output?

### Our approach

PrintIO splits an interactive object into three connected parts — **physical input**, **mechanical transmission**, and **visual output**. Pressing, sliding, or rotating an input moves a printed mechanism inside the object, which shifts a visual code on a camera-facing surface. Smartphones, PCs, VR headsets, or other camera-equipped devices read that code directly. The whole chain is printed in one go, with no assembly, attached markers, or embedded electronics.

### Contributions

- **A fabrication approach** that bridges physical input and visual output within a single printed object, built on composable mechanical I/O primitives.
- **A computational design workflow** for composing, connecting, motion-validating, and generating fabrication-ready PrintIO structures.
- **Characterizations and applications** that evaluate PrintIO's capabilities and limits across devices and interaction scenarios.

## Related Work

### Sensing in interactive objects

Many fabrication techniques embed sensing directly into objects — conductive printing for touch and pressure, circuits built into paper artifacts, rotary encoders printed into mechanisms, or conductive traces combined with compliant structures. They make custom interactive objects possible, but still depend on conductive materials, electrical connections, or sensing hardware. Other work moves sensing outside the object using sound or magnets, though each still needs modality-specific hardware. Cameras, by contrast, are already everywhere — PrintIO builds on that.

### Vision-based sensing of physical interaction

Printed objects can carry static codes for identification and tracking, and several systems make visual markers *dynamic* through paper mechanisms, moiré patterns, or machine-taught appearance changes. A few go further and relay input to a camera through mechanisms, mirrors, or infrared markers. These approaches still constrain where inputs can be placed, or require cutting, folding, gluing, and assembly.

| System | Inputs | Input must face camera | Readout | Fabrication | Manual post-processing |
| --- | --- | --- | --- | --- | --- |
| Teachable Reality | Slide, rotate, … | Yes | Discrete | Machine learning | None |
| Printed Paper Markers | Press, slide, rotate, … | Yes | Discrete & continuous | Paper printing | Cutting, folding, gluing |
| DynaTags | Press, slide, rotate, … | Yes | Discrete | Paper printing | Cutting, folding, taping, assembly |
| MoiréWidgets | Press, slide, rotate | Yes | Discrete & continuous | 3D + laser printing | Attachment, alignment, assembly |
| Sauron | Press, slide, rotate, … | Partly | Discrete & continuous | 3D printing + internal camera | Support removal, coloring, gluing, assembly |
| ClipWidgets | Press, slide, rotate | Partly | Discrete & continuous | 3D printing + mirror | Gluing, assembly |
| Nintendo Labo (IR) | Press, pull, … | Partly | Discrete & continuous | Cardboard + Joy-Con | Folding, attachment, assembly |
| **PrintIO** | **Press, slide, rotate, …** | **No** | **Discrete & continuous** | **One-step 3D printing** | **None** |

### Functional 3D-printed structures

Printed metamaterials, springs, locking structures, cable-driven joints, and pneumatic logic show that a single print can hold complex mechanical behavior without assembly. PrintIO extends this idea from motion to **interaction**: input, transmission, and machine-readable output all printed together.

## PrintIO Overview

### Overview

PrintIO organizes physical interaction into three consecutive stages: **physical input**, **mechanical transmission**, and **visual output**. A press, slide, or rotation first produces translational or rotational motion. Internal mechanisms carry and transform that motion, driving a change in the visual output. An external camera reads the new visual state and maps it to digital input.

To build this chain, inputs are described as basic translations and rotations, and matched with transmission structures whose kinematic models predict output displacement and motion envelope. Machine-readable visual encoding and print-in-place strategies — clearances, motion gaps, and breakaway bridges — then let input, transmission, and output be printed as one object.

![The PrintIO pipeline: concept, modeling, transmission design, one-step 3D printing, and interaction.](/media/images/docs/figures/overview.png)

This architecture gives designers three capabilities:

- **Diverse physical inputs** — translation and rotation along any axis, so controls can follow the object's shape and use.
- **Input and readout in different places** — transmission separates where you touch from where the camera looks, so inputs can be hidden, occluded, or face away.
- **One unified readout** — every input becomes the same kind of linear displacement, so multiple states can share one readout plane and one decoding pipeline.

### Physical Input

PrintIO describes every input with the six rigid-body degrees of freedom: translations <span class="math"><i>T</i><sub><i>x</i></sub>, <i>T</i><sub><i>y</i></sub>, <i>T</i><sub><i>z</i></sub></span> and rotations <span class="math"><i>R</i><sub><i>x</i></sub>, <i>R</i><sub><i>y</i></sub>, <i>R</i><sub><i>z</i></sub></span>.

- **Press** — translation normal to the surface
- **Slide** — translation along the surface
- **Rotate** — knobs, levers, and steering-like controls rotating about an axis

These primitives can also be chained to describe compound actions — inserting then turning a key, or pressing a handbrake button then pulling the lever.

![Physical inputs described as translations and rotations along different axes.](/media/images/docs/figures/input.png)

### Mechanical Transmission

Whatever the input, PrintIO converts it into one thing: **the constrained motion of an output slider**. Two slider-and-linkage mechanisms do the work, and because one mechanism's output can drive another, they can be chained to route motion across axes and locations.

#### Translational transmission

Used for **slide** and **press** inputs.

**Direct.** When input and output move along parallel axes (e.g. <span class="math"><i>T</i><sub><i>y</i></sub> → <i>T</i><sub><i>y</i></sub></span>), a rigid rod couples two sliders, so displacement transfers one-to-one:

<div class="equation">Δ<i>y</i> = Δ<i>x</i></div>

A printed spring can be added to return press-based inputs to rest.

![Translational transmission: (a) kinematic model; (b) press input prototype; (c) slide input prototype.](/media/images/docs/figures/trans1.png)

**Direction-changing.** When the axes differ (e.g. <span class="math"><i>T</i><sub><i>z</i></sub> → <i>T</i><sub><i>y</i></sub></span>), a fixed-length linkage <span class="math"><i>L</i></span> with revolute ends joins two sliders on differently oriented guides. For orthogonal guides:

<div class="equation"><i>y</i>(<i>x</i>) = √(<i>L</i><sup>2</sup> − <i>x</i><sup>2</sup>)</div>

The relationship is non-linear: within the operating range, the input position sets the linkage angle and therefore the output position. Reorienting the mechanism applies the same principle to any pair of axes.

![Direction-changing translational transmission.](/media/images/docs/figures/trans2.png)

#### Rotational transmission

<div class="split">
<div class="split-text">

Used for **rotate** inputs. A slider-crank converts angle into slider position. With crank length <span class="math"><i>r</i></span>, rod length <span class="math"><i>l</i></span>, and offset <span class="math"><i>e</i></span>:

<div class="equation"><i>x</i>(<i>θ</i>) = <i>r</i> cos <i>θ</i> + √(<i>l</i><sup>2</sup> − (<i>e</i> − <i>r</i> sin <i>θ</i>)<sup>2</sup>)</div>

When the output must run parallel to the rotation axis, a slider-crank is chained with a direction-changing stage (e.g. <span class="math"><i>R</i><sub><i>x</i></sub> → <i>T</i><sub><i>y</i></sub> → <i>T</i><sub><i>x</i></sub></span>), so any rotation axis can reach the desired output direction.

</div>
<div class="split-media">

![Rotational transmission based on a slider-crank mechanism.](/media/images/docs/figures/trans3.png)

</div>
</div>

These kinematic models set the travel and swept space of each moving part. Motion envelopes and collisions are checked in CAD before printing.

### Visual Readout

#### Visual encoding

Slider motion is shown as a black-and-white grid code, inspired by ArUco fiducial markers:

- **Boundary frame** — locates the code and corrects perspective
- **Orientation features** — fix the reading direction
- **State grid** — encodes the interaction state as a binary pattern

As the slider moves, the pattern shifts in the readout window, giving both discrete states and continuous displacement. Outputs from several inputs can share one code, so a single image captures all of them. Grid size and patterns are customizable per mapping.

![Visual encoding: (a) slider displacement changes the camera-readable code; (b) a bounding frame, an orientation notch, and output regions whose binary patterns encode the state.](/media/images/docs/figures/code.png)

#### Decoding and cross-device readout

A lightweight pipeline detects the frame, rectifies perspective, reads orientation, binarizes the image, and samples the grid. Candidates that fail geometry or matching checks are discarded.

- **Continuous input** — the first frame is a reference; binary grid matching gives whole-cell shifts and grayscale template matching refines sub-cell displacement.
- **Rotary input** — because a slider-crank moves back and forth, frame-to-frame direction and previous state disambiguate the rotation phase.

The same decoder runs on PCs, smartphones, and embedded camera modules. Decoded states are sent as JSON over TCP to apps such as Processing, keeping sensing separate from application logic.

![Decoding pipeline: capture, grayscale and thresholding, code detection, rectification, and state recovery.](/media/images/docs/figures/cv.png)

### One-step Fabrication

Input, transmission, and output are printed together as a single print-in-place structure.

| Setting | Value |
| --- | --- |
| Printers | Bambu Lab A1 / A1 mini (FDM) |
| Material | Bambu Lab PLA Basic |
| Slicer | Bambu Studio |
| Nozzle / layer height | 0.4 mm / 0.2 mm |
| Linkage–slider clearance | 0.3 mm |
| Output slider clearance | 0.4 mm |
| Breakaway bridge cross-section | 0.42 mm × 0.18 mm |

**Breakaway bridges** hold suspended or movable parts in place while printing. The first press or turn after printing snaps them, releasing the mechanism — no supports to dig out, no soluble filament.

**Multi-material codes.** Codes don't have to be black and white. Colors can match the object as long as the grid, notch, and frame keep enough grayscale contrast (following ISO/IEC 29158 contrast principles). A purge tower keeps color transitions clean.

![One-step fabrication: (a) input, transmission, and output integrated in one object; (b–d) clearances and breakaway bridges keep moving parts from fusing while stabilizing them during printing.](/media/images/docs/figures/fab.png)

## Input–Output Mapping

Because motion is routed through the object's interior, inputs and outputs don't have to share a position, orientation, or face.

### One-to-one

<div class="split split-media-left">
<div class="split-text">

<div class="equation"><i>I</i><sub>1</sub> → <i>O</i><sub>1</sub></div>

One input drives one output — e.g. a control on the top or side driving a code on the front.

</div>
<div class="split-media">

![One-to-one mappings across different input directions.](/media/images/docs/figures/1to1.png)

</div>
</div>

### One-to-many and many-to-one

<div class="split">
<div class="split-text">

<div class="equation"><i>I</i><sub>1</sub> → <i>O</i><sub>1</sub>, …, <i>O</i><sub><i>n</i></sub> &nbsp;&nbsp;&nbsp; <i>I</i><sub>1</sub>, …, <i>I</i><sub><i>m</i></sub> → <i>O</i><sub>1</sub></div>

Branch one input to several outputs, or gather inputs from different places into one compact readout area.

</div>
<div class="split-media">

![Expanded input–output mappings.](/media/images/docs/figures/nton.png)

</div>
</div>

### Many-to-many

<div class="equation"><i>I</i><sub>1</sub>, …, <i>I</i><sub><i>m</i></sub> → <i>O</i><sub>1</sub>, …, <i>O</i><sub><i>n</i></sub></div>

Multiple independent or partially shared transmission paths fit inside one object and converge on a shared readout region.

### Modules

Each basic mapping is packaged as a **standard module** that can be moved, rotated, and combined on a shared grid. Designers place a module, link its terminals to the chosen input and output, and add more modules for more controls — without redesigning the mechanism each time.

![Standardized I/O modules combined into complex object geometries.](/media/images/docs/figures/modular.png)

## Design Tool

### Workflow

<div class="split">
<div class="split-text">

1. **Specify interaction** — import a 3D model; choose input and output locations and motion types.
2. **Compose transmission** — pick mappings and place modules; the tool generates the minimum motion space, which you can adjust.
3. **Validate motion** — simulate input–output displacement and check for collisions; iterate if needed.
4. **Prepare fabrication** — auto-generate breakaway bridges and export a multi-material model for FDM printing.

</div>
<div class="split-media">

![The PrintIO design workflow.](/media/images/docs/figures/design-tool.png)

</div>
</div>

### Software

The tool is built on **Rhinoceros**, **Grasshopper**, and **Eto.Forms**: Rhino for modeling, Grasshopper for parametric module generation, and Eto.Forms for the mapping and fabrication interface. For kinematic checks, geometry is exported to **Creo**, where joints are assigned and motion analysis produces displacement curves and collision detection.

### Website

This site collects the input and transmission modules, recommended parameters, fabrication guidelines, application examples, downloadable resources, and the visual readout software for connecting prints to camera devices.

![The PrintIO companion website.](/media/images/docs/figures/web.png)

## Evaluation

Five samples of each basic mechanism were printed in the same batch and tested separately (n = 5). A servo-and-robotic-arm rig actuated every input with fixed displacement, rotation, and cycle counts.

### Transmission accuracy

Accuracy compares measured output <span class="math"><i>l</i><sub>2</sub></span> with the kinematic prediction <span class="math"><i>l</i><sub>1</sub></span> (10 mm press for translation; 0°→180° turn for rotation):

<div class="equation"><i>α</i> = (1 − |<i>l</i><sub>1</sub> − <i>l</i><sub>2</sub>| / <i>l</i><sub>1</sub>) × 100%</div>

Both mechanisms show a short **break-in period**: accuracy rises from roughly 86% (translation) and 81% (rotation) at first, then stabilizes above 90%, with rotation peaking near 96%. Early surface roughness and friction wear in with use.

### Durability

A transmission counts as valid when <span class="math"><i>α</i> ≥ 90%</span>; robustness is the valid share of every 100 cycles.

| Cycles | Translation | Rotation |
| --- | --- | --- |
| 0–500 | ≈ 90%+ | ≈ 90%+ |
| 1000 | — | ≈ 84% |
| 1500 | ≈ 92% | ≈ 81% |

Linear sliding stays stable; the rotation mechanism has more moving contacts and wears faster.

![Automated mechanical test setup and results.](/media/images/docs/figures/ev1.png)

### Visual readout

Tested on an **ESP32-S3** camera, a **smartphone**, and a **PC camera**.

| Condition | Result |
| --- | --- |
| Illumination | Fails only in darkness; reliable from 20% light upward |
| Viewing angle | Reliable from 0° to 40°; fails at 50° |
| Reading distance | ESP32-S3 short range; smartphone wider; PC camera longest |

Readout is not tied to any one device — from low-cost embedded cameras to phones and PCs.

![Cross-device visual readout performance.](/media/images/docs/figures/ev2.png)

## Applications

### Embedded interactive objects

**Interactive Rabbit.** Press the back or flick the tail — both are part of the rabbit's own shape. Internal mechanisms move codes on the bottom surface, read by a camera below. Printed at 25 mm and 15 mm.

![Interactive Rabbit.](/media/images/docs/figures/app-tuzi.png)

**Camera-Tracked Blaster.** Rack the slide, then pull the trigger. Each action drives its own mechanism and code, read by a PC camera to control a shooting game — keeping the real manipulation sequence instead of abstract buttons.

![Camera-Tracked Blaster.](/media/images/docs/figures/app-gun.png)

### Multi-input tangible controllers

**Handheld Game Controller.** Several controls in one compact body, with outputs spread across two faces of the controller.

![Handheld Game Controller.](/media/images/docs/figures/app-shoubing.png)

**Fishing Rod Controller.** Casting extends the rod (linear input); turning the reel adds rotation. The rod extension is printed separately due to build volume; the main body with all mechanisms is one print.

![Fishing Rod Controller.](/media/images/docs/figures/app-fish.png)

### Tangible interfaces for AR and VR

**AR Creature Catcher.** A binocular-like device: the phone's rear camera runs the AR view while the front camera reads the controller's codes.

![AR Creature Catcher.](/media/images/docs/figures/app-ar.png)

**VR Steering Wheel.** Steering rotation, a horn press, and left/right presses for acceleration and braking — each with its own transmission.

![VR Steering Wheel.](/media/images/docs/figures/app-vr.png)

## Limitations and Future Work

<div class="split split-media-left split-top">
<div class="split-text">

- **Complexity is redistributed, not removed.** Electronics are replaced by internal space, motion envelopes, friction, and output visibility. Dense multi-input objects may need automated routing and packing, or inverse design from desired input/output locations.
- **Expressiveness and bandwidth.** Current primitives cover press, slide, rotate, trigger, and steer. Multi-axis, high-precision, or simultaneous inputs may cause cross-talk; capacity is bounded by travel, code size, and camera resolution.
- **Fabrication dependence.** Clearances and parameters are tuned for one printer setup. Calibration coupons, friction and wear modeling, compliant joints, and low-friction materials could improve transfer and lifetime.
- **Camera as infrastructure and boundary.** A camera and line of sight are still required; darkness, steep angles, and occlusion remain hard. Codes could become human-readable patterns, and fluorescent or glow-in-the-dark materials could help in low light.

</div>
<div class="split-media">

![Future directions: human-readable codes and fluorescent outputs for low light.](/media/images/docs/figures/future.png)

</div>
</div>

## Conclusion

PrintIO prints the whole interaction chain — physical input, mechanical transmission, and machine-readable visual output — as one object that any camera-equipped device can read, with no embedded electronics. Composable mechanical I/O primitives, a design workflow, and applications from game controllers to AR/VR interfaces show how sensing-related function can be shaped through structure and fabrication.

## References

1. AlAlawi, Marwa, Noah Pacik-Nelson, Junyi Zhu, Ben Greenspan, Andrew Doan, Brandon Wong, Benjamin Owen-Block, et al. 2023. “MechSense: A Design and Fabrication Pipeline for Integrating Rotary Encoders into 3D Printed Mechanisms.” In *Proceedings of the 2023 CHI Conference on Human Factors in Computing Systems*. [doi:10.1145/3544548.3581361](https://doi.org/10.1145/3544548.3581361).
2. Bächer, Moritz, Benjamin Hepp, Fabrizio Pece, Paul G. Kry, Bernd Bickel, Bernhard Thomaszewski, and Otmar Hilliges. 2016. “DefSense: Computational Design of Customized Deformable Input Devices.” In *Proceedings of the 2016 CHI Conference on Human Factors in Computing Systems*. [doi:10.1145/2858036.2858354](https://doi.org/10.1145/2858036.2858354).
3. Campos Zamora, Daniel, Mustafa Doga Dogan, Alexa F. Siu, Eunyee Koh, and Chang Xiao. 2024. “Moiréwidgets: High-Precision, Passive Tangible Interfaces via Moiré Effect.” In *Proceedings of the 2024 CHI Conference on Human Factors in Computing Systems*. [doi:10.1145/3613904.3642734](https://doi.org/10.1145/3613904.3642734).
4. Dogan, Mustafa Doga, Faraz Faruqi, Andrew Day Churchill, Kenneth Friedman, Leon Cheng, Sriram Subramanian, and Stefanie Mueller. 2020. “G-ID: Identifying 3D Prints Using Slicing Parameters.” In *Proceedings of the 2020 CHI Conference on Human Factors in Computing Systems*. [doi:10.1145/3313831.3376202](https://doi.org/10.1145/3313831.3376202).
5. Dogan, Mustafa Doga, Raul Garcia-Martin, Patrick William Haertel, Jamison John O’Keefe, Ahmad Taka, Akarsh Aurora, Raul Sanchez-Reillo, and Stefanie Mueller. 2023. “BrightMarker: 3D Printed Fluorescent Markers for Object Tracking.” In *Proceedings of the 36th Annual ACM Symposium on User Interface Software and Technology*. [doi:10.1145/3586183.3606758](https://doi.org/10.1145/3586183.3606758).
6. Dogan, Mustafa Doga, Ahmad Taka, Michael Lu, Yunyi Zhu, Akshat Kumar, Aakar Gupta, and Stefanie Mueller. 2022. “InfraredTags: Embedding Invisible AR Markers and Barcodes Using Low-Cost, Infrared-Based 3D Printing and Imaging Tools.” In *Proceedings of the 2022 CHI Conference on Human Factors in Computing Systems*. [doi:10.1145/3491102.3501951](https://doi.org/10.1145/3491102.3501951).
7. Fitzmaurice, George W., Hiroshi Ishii, and William A. S. Buxton. 1995. “Bricks: Laying the Foundations for Graspable User Interfaces.” In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems*. [doi:10.1145/223904.223964](https://doi.org/10.1145/223904.223964).
8. Forman, Jack, Mustafa Doga Dogan, Hamilton Forsythe, and Hiroshi Ishii. 2020. “DefeXtiles: 3D Printing Quasi-Woven Fabric via Under-Extrusion.” In *Proceedings of the 33rd Annual ACM Symposium on User Interface Software and Technology*. [doi:10.1145/3379337.3415876](https://doi.org/10.1145/3379337.3415876).
9. Gao, Wei, Yunbo Zhang, Diogo C. Nazzetta, Karthik Ramani, and Raymond J. Cipra. 2015. “RevoMaker: Enabling Multi-Directional and Functionally-Embedded 3D Printing Using a Rotational Cuboidal Platform.” In *Proceedings of the 28th Annual ACM Symposium on User Interface Software & Technology*. [doi:10.1145/2807442.2807476](https://doi.org/10.1145/2807442.2807476).
10. Gong, Jun, Olivia Seow, Cedric Honnet, Jack Forman, and Stefanie Mueller. 2021. “MetaSense: Integrating Sensing Capabilities into Mechanical Metamaterial.” In *Proceedings of the 34th Annual ACM Symposium on User Interface Software and Technology*. [doi:10.1145/3472749.3474806](https://doi.org/10.1145/3472749.3474806).
11. Gong, Nan-Wei, Jürgen Steimle, Simon Olberding, Steve Hodges, Nicholas Gillian, Yoshihiro Kawahara, and Joseph A. Paradiso. 2014. “PrintSense: A Versatile Sensing Technique to Support Multimodal Flexible Surface Interaction.” In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems*. [doi:10.1145/2556288.2557173](https://doi.org/10.1145/2556288.2557173).
12. Harrison, Chris, Robert Xiao, and Scott E. Hudson. 2012. “Acoustic Barcodes: Passive, Durable and Inexpensive Notched Identification Tags.” In *Proceedings of the 25th Annual ACM Symposium on User Interface Software and Technology*. [doi:10.1145/2380116.2380187](https://doi.org/10.1145/2380116.2380187).
13. He, Liang, Huaishu Peng, Michelle Lin, Ravikanth Konjeti, François Guimbretière, and Jon E. Froehlich. 2019. “Ondulé: Designing and Controlling 3D Printable Springs.” In *Proceedings of the 32nd Annual ACM Symposium on User Interface Software and Technology*. [doi:10.1145/3332165.3347951](https://doi.org/10.1145/3332165.3347951).
14. He, Liang, Xia Su, Huaishu Peng, Jeffrey Ian Lipton, and Jon E. Froehlich. 2022. “Kinergy: Creating 3D Printable Motion Using Embedded Kinetic Energy.” In *Proceedings of the 35th Annual ACM Symposium on User Interface Software and Technology*. [doi:10.1145/3526113.3545636](https://doi.org/10.1145/3526113.3545636).
15. Ion, Alexandra, Johannes Frohnhofen, Ludwig Wall, Robert Kovacs, Mirela Alistar, Jack Lindsay, Pedro Lopes, Hsiang-Ting Chen, and Patrick Baudisch. 2016. “Metamaterial Mechanisms.” In *Proceedings of the 29th Annual Symposium on User Interface Software and Technology*. [doi:10.1145/2984511.2984540](https://doi.org/10.1145/2984511.2984540).
16. Ion, Alexandra, David Lindlbauer, Philipp Herholz, Marc Alexa, and Patrick Baudisch. 2019. “Understanding Metamaterial Mechanisms.” In *Proceedings of the 2019 CHI Conference on Human Factors in Computing Systems*. [doi:10.1145/3290605.3300877](https://doi.org/10.1145/3290605.3300877).
17. Ion, Alexandra, Ludwig Wall, Robert Kovacs, and Patrick Baudisch. 2017. “Digital Mechanical Metamaterials.” In *Proceedings of the 2017 CHI Conference on Human Factors in Computing Systems*. [doi:10.1145/3025453.3025624](https://doi.org/10.1145/3025453.3025624).
18. Ishii, Hiroshi, and Brygg Ullmer. 1997. “Tangible Bits: Towards Seamless Interfaces Between People, Bits and Atoms.” In *Proceedings of the ACM SIGCHI Conference on Human Factors in Computing Systems*. [doi:10.1145/258549.258715](https://doi.org/10.1145/258549.258715).
19. Laput, Gierad, Eric Brockmeyer, Scott E. Hudson, and Chris Harrison. 2015. “Acoustruments: Passive, Acoustically-Driven, Interactive Controls for Handheld Devices.” In *Proceedings of the 33rd Annual ACM Conference on Human Factors in Computing Systems*. [doi:10.1145/2702123.2702414](https://doi.org/10.1145/2702123.2702414).
20. Li, Dingzeyu, Avinash S. Nair, Shree K. Nayar, and Changxi Zheng. 2017. “AirCode: Unobtrusive Physical Tags for Digital Fabrication.” In *Proceedings of the 30th Annual ACM Symposium on User Interface Software and Technology*. [doi:10.1145/3126594.3126635](https://doi.org/10.1145/3126594.3126635).
21. Li, Jiaji, Shuyue Feng, Maxine Perroni-Scharf, Yujia Liu, Emily Guan, Guanyun Wang, and Stefanie Mueller. 2025. “Xstrings: 3D Printing Cable-Driven Mechanism for Actuation, Deformation, and Manipulation.” In *Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems*. [doi:10.1145/3706598.3714282](https://doi.org/10.1145/3706598.3714282).
22. Li, Jiaji, Mingming Li, Junzhe Ji, Deying Pan, Yitao Fan, Kuangqi Zhu, Yue Yang, et al. 2023. “All-in-One Print: Designing and 3D Printing Dynamic Objects Using Kinematic Mechanism Without Assembly.” In *Proceedings of the 2023 CHI Conference on Human Factors in Computing Systems*. [doi:10.1145/3544548.3581440](https://doi.org/10.1145/3544548.3581440).
23. Li, Mingming, Dingning Cao, Xiang Chang, Karla Sahin, Stefanie Mueller, and Jiaji Li. 2026. “Xspine: Integrating Motion Sensing Capability into Dynamic Structures Using Multi-Material FDM 3D Printing.” In *Proceedings of the 2026 CHI Conference on Human Factors in Computing Systems*. [doi:10.1145/3772318.3791317](https://doi.org/10.1145/3772318.3791317).
24. Liang, Rong-Hao, Kai-Yin Cheng, Li-Wei Chan, Chuan-Xhyuan Peng, Mike Y. Chen, Rung-Huei Liang, De-Nian Yang, and Bing-Yu Chen. 2013. “GaussBits: Magnetic Tangible Bits for Portable and Occlusion-Free Near-Surface Interactions.” In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems*. [doi:10.1145/2470654.2466185](https://doi.org/10.1145/2470654.2466185).
25. Maia, Henrique Teles, Dingzeyu Li, Yuan Yang, and Changxi Zheng. 2019. “LayerCode: Optical Barcodes for 3D Printed Shapes.” *ACM Transactions on Graphics* 38 (4). [doi:10.1145/3306346.3322960](https://doi.org/10.1145/3306346.3322960).
26. Monteiro, Kyzyl, Ritik Vatsal, Neil Chulpongsatorn, Aman Parnami, and Ryo Suzuki. 2023. “Teachable Reality: Prototyping Tangible Augmented Reality with Everyday Objects by Leveraging Interactive Machine Teaching.” In *Proceedings of the 2023 CHI Conference on Human Factors in Computing Systems*. [doi:10.1145/3544548.3581449](https://doi.org/10.1145/3544548.3581449).
27. Mueller, Stefanie, Sangha Im, Serafima Gurevich, Alexander Teibrich, Lisa Pfisterer, François Guimbretière, and Patrick Baudisch. 2014. “WirePrint: 3D Printed Previews for Fast Prototyping.” In *Proceedings of the 27th Annual ACM Symposium on User Interface Software and Technology*. [doi:10.1145/2642918.2647359](https://doi.org/10.1145/2642918.2647359).
28. Mueller, Stefanie, Bastian Kruck, and Patrick Baudisch. 2013. “LaserOrigami: Laser-Cutting 3D Objects.” In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems*. [doi:10.1145/2470654.2481358](https://doi.org/10.1145/2470654.2481358).
29. Mueller, Stefanie, Tobias Mohr, Kerstin Guenther, Johannes Frohnhofen, and Patrick Baudisch. 2014. “faBrickation: Fast 3D Printing of Functional Objects by Integrating Construction Kit Building Blocks.” In *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems*. [doi:10.1145/2556288.2557005](https://doi.org/10.1145/2556288.2557005).
30. Nintendo. 2018. “Nintendo Labo Developer Interview – Part 2: Prototyping and Development.” [https://www.nintendo.com/en-gb/News/2018/April/Nintendo-Labo-developer-interview-Part-2-Prototyping-and-Development-1369593.html](https://www.nintendo.com/en-gb/News/2018/April/Nintendo-Labo-developer-interview-Part-2-Prototyping-and-Development-1369593.html).
31. Ramakers, Raf, Kashyap Todi, and Kris Luyten. 2015. “PaperPulse: An Integrated Approach for Embedding Electronics in Paper Designs.” In *Proceedings of the 33rd Annual ACM Conference on Human Factors in Computing Systems*. [doi:10.1145/2702123.2702487](https://doi.org/10.1145/2702123.2702487).
32. Rivera, Michael L., Melissa Moukperian, Daniel Ashbrook, Jennifer Mankoff, and Scott E. Hudson. 2017. “Stretching the Bounds of 3D Printing with Embedded Textiles.” In *Proceedings of the 2017 CHI Conference on Human Factors in Computing Systems*. [doi:10.1145/3025453.3025460](https://doi.org/10.1145/3025453.3025460).
33. Savage, Valkyrie, Colin Chang, and Björn Hartmann. 2013. “Sauron: Embedded Single-Camera Sensing of Printed Physical User Interfaces.” In *Proceedings of the 26th Annual ACM Symposium on User Interface Software and Technology*. [doi:10.1145/2501988.2501992](https://doi.org/10.1145/2501988.2501992).
34. Savage, Valkyrie, Andrew Head, Björn Hartmann, Dan B. Goldman, Gautham J. Mysore, and Wilmot Li. 2015. “Lamello: Passive Acoustic Sensing for Tangible Input Components.” In *Proceedings of the 33rd Annual ACM Conference on Human Factors in Computing Systems*. [doi:10.1145/2702123.2702207](https://doi.org/10.1145/2702123.2702207).
35. Savage, Valkyrie, Ryan M. Schmidt, Tovi Grossman, George W. Fitzmaurice, and Björn Hartmann. 2014. “A Series of Tubes: Adding Interactivity to 3D Prints Using Internal Pipes.” In *Proceedings of the 27th Annual ACM Symposium on User Interface Software and Technology*. [doi:10.1145/2642918.2647374](https://doi.org/10.1145/2642918.2647374).
36. Savage, Valkyrie, Carlos Tejada, Mengyu Zhong, Raf Ramakers, Daniel Ashbrook, and Hyunyoung Kim. 2022. “AirLogic: Embedding Pneumatic Computation and i/o in 3D Models to Fabricate Electronics-Free Interactive Objects.” In *Proceedings of the 35th Annual ACM Symposium on User Interface Software and Technology*. [doi:10.1145/3526113.3545642](https://doi.org/10.1145/3526113.3545642).
37. Savage, Valkyrie, Xiaohan Zhang, and Björn Hartmann. 2012. “Midas: Fabricating Custom Capacitive Touch Sensors to Prototype Interactive Objects.” In *Proceedings of the 25th Annual ACM Symposium on User Interface Software and Technology*. [doi:10.1145/2380116.2380189](https://doi.org/10.1145/2380116.2380189).
38. Scheirer, Cassandra, and Chris Harrison. 2022. “DynaTags: Low-Cost Fiducial Marker Mechanisms.” In *Proceedings of the 2022 International Conference on Multimodal Interaction*. [doi:10.1145/3536221.3556591](https://doi.org/10.1145/3536221.3556591).
39. Schmitz, Martin, Mohammadreza Khalilbeigi, Matthias Balwierz, Roman Lissermann, Max Mühlhäuser, and Jürgen Steimle. 2015. “Capricate: A Fabrication Pipeline to Design and 3D Print Capacitive Touch Sensors for Interactive Objects.” In *Proceedings of the 28th Annual ACM Symposium on User Interface Software & Technology*. [doi:10.1145/2807442.2807503](https://doi.org/10.1145/2807442.2807503).
40. Schmitz, Martin, Jürgen Steimle, Jochen Huber, Niloofar Dezfuli, and Max Mühlhäuser. 2017. “Flexibles: Deformation-Aware 3D-Printed Tangibles for Capacitive Touchscreens.” In *Proceedings of the 2017 CHI Conference on Human Factors in Computing Systems*. [doi:10.1145/3025453.3025663](https://doi.org/10.1145/3025453.3025663).
41. Schumacher, Christian, Bernd Bickel, Jan Rys, Steve Marschner, Chiara Daraio, and Markus Gross. 2015. “Microstructures to Control Elasticity in 3D Printing.” *ACM Transactions on Graphics* 34 (4). [doi:10.1145/2766926](https://doi.org/10.1145/2766926).
42. Sitthi-Amorn, Pitchaya, Javier E. Ramos, Yuwang Wang, Joyce Kwan, Justin T. Lan, Wenshou Wang, and Wojciech Matusik. 2015. “MultiFab: A Machine Vision Assisted Platform for Multi-Material 3D Printing.” *ACM Transactions on Graphics* 34 (4). [doi:10.1145/2766962](https://doi.org/10.1145/2766962).
43. Takahashi, Haruki, Parinya Punpongsanon, and Jeeeun Kim. 2020. “Programmable Filament: Printed Filaments for Multi-Material 3D Printing.” In *Proceedings of the 33rd Annual ACM Symposium on User Interface Software and Technology*. [doi:10.1145/3379337.3415863](https://doi.org/10.1145/3379337.3415863).
44. Visschedijk, Aaron, Hyunyoung Kim, Carlos Tejada, and Daniel Ashbrook. 2022. “ClipWidgets: 3D-Printed Modular Tangible UI Extensions for Smartphones.” In *Proceedings of the Sixteenth International Conference on Tangible, Embedded, and Embodied Interaction*. [doi:10.1145/3490149.3501314](https://doi.org/10.1145/3490149.3501314).
45. Yan, Zeyu, and Huaishu Peng. 2021. “FabHydro: Printing Interactive Hydraulic Devices with an Affordable SLA 3D Printer.” In *Proceedings of the 34th Annual ACM Symposium on User Interface Software and Technology*. [doi:10.1145/3472749.3474751](https://doi.org/10.1145/3472749.3474751).
46. Zheng, Clement, Peter Gyory, and Ellen Yi-Luen Do. 2020. “Tangible Interfaces with Printed Paper Markers.” In *Proceedings of the 2020 ACM Designing Interactive Systems Conference*. [doi:10.1145/3357236.3395578](https://doi.org/10.1145/3357236.3395578).
