# Pico for iPhone 15 Pro Max

Open pico-stand.step for the upright position. The six dark boxes around the knees and ankles mark pitch actuator space. The ankle uses a recessed foot. The pitch axles and servo-side cheeks are spaced apart for assembly. The 45 mm leg links, 47 and 45 mm arm links and 42 by 76 mm feet are in the parts folder.

Roll joints, splines, fasteners, hand details, wiring, electronics, full carrier and positive phone retention still need design and testing. The moving preview illustrates the target gait. The static assembly has no balance control. Test with a dummy load and overhead support.

## Fit study

All dimensions are millimetres. In CAD, X points right, Y points toward the top edge of the phone and Z points toward the viewer. Open the assembly STEP in a mechanical CAD editor. Individual STEP solids and tessellated STL parts are supplied for fit review. Only the static positions shown have been checked for solid intersections. The checks exclude omitted items and all dynamic loads.

The shared 81 × 164 × 11.5 mm bumper has a 1.4 mm rear web, four 2.3 mm clearances on a 50 × 48 mm grid and access to the buttons, USB-C port, speaker and camera island. Corner shape, material compliance, isolation, manufacturing clearance and camera field of view are provisional. The nominal 76.73 × 159.86 × 8.25 mm envelope comes from [Apple’s mechanical drawing](https://developer.apple.com/download/files/accessories/dimensional-drawings/iphone-15-pro-max.pdf). It omits local glass curvature. Verify with physical gauges before considering any device fit.

Read the project engineering notes for load assumptions, sources, and the next tests. Parts.csv lists line totals. The estimates exclude the phone. To regenerate the shared studies from the root of this download, install cadquery 2.6.1 under Python 3.12 and run `python tools/phone-cad/build.py`. Results go into .local/phone-cad.
