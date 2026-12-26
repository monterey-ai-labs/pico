# Pico mechanical and electrical sizing

**Prototype study.** The phone is the upright head and torso. Two articulated arms and two independent legs attach to a separate structural spine. No physical fit, unsupported walking, balancing, control firmware or run time has been verified. Begin with an overhead support and an inert phone surrogate.

## Parts budget

The [parts list](../../src/pico-parts.json) prices each whole row in USD. It links the purchase pages for the electronics and marks custom manufacturing, wiring and estimated installed weights. Run `node tools/pico/check.mjs` to reproduce the load and power checks.

| Group | Parts | Installed mass |
| --- | ---: | ---: |
| Case, controller, battery and distribution | $242.02 | 192.7 g |
| Two legs, sensors, feet and brackets | $1,220.70 | 344.0 g |
| Two arms with their controller and regulator | $339.84 | 76.5 g |
| Total before the phone | **$1,802.56** | **613.2 g** |

Including a [221 g iPhone 15 Pro Max](https://support.apple.com/en-us/111828), the target mass is **834.2 g**. The [ten leg motors](https://robotis.us/products/dynamixel-xc330-t288-t) account for $1,033.90. ROBOTIS lists an extended lead time. Confirm all ten, harnesses and companion parts before ordering. Excludes phone, tools, charger, fixtures, software development, labor, shipping and tax.

## Packaging

Use the portrait phone center as the origin. X is right, Y up and Z forward through the screen. Dimensions below are in millimeters.

* Size the cradle around 159.9 × 76.7 × 8.25, allowing for the camera island, buttons, USB-C, speaker, thermal clearance and a soft edge. Use a positive clasp with a secondary retention strap. Put the hip and shoulder loads into the metal frame. Check the [Apple accessory drawings](https://developer.apple.com/accessories/) and then test a dummy before clamping a real phone.
* Target a rear equipment bay about 72 × 117 × 24 clear of the camera. The 62 × 27 × 19 pack fits across one end. Two parallel 66 × 25 and 62.5 × 25.4 control boards can stack with insulation and low-profile wiring. The 43.2 × 31.8 and 25.4 × 25.4 regulators need ventilation. Leave room for the antenna, 5 V board, IMU, fused power board, harness bends and removable cell cover. Component envelopes exclude connector overhang. Routing and cooling may require a deeper housing.
* Hip centers are at X ±23, Y −102, Z −8. Thigh and shin are 45 each between axes. The ankle reference is 25 above the floor. Straight legs put the phone center 217 above the ground and its top just under 297. Allow about 300 overall. Each sole is 42 × 76, approximately 9 thick. At 46 center spacing the inner gap is only 4. Test ankle roll and toe clearance through the entire swing.
* Five joints per leg provide hip roll and pitch, knee pitch, ankle pitch and roll. The [XC330-T288-T](https://emanual.robotis.com/docs/en/dxl/x/xc330-t288/) is 20 × 34 × 26 and 23 g. Each orthogonal pair needs staggered motor bodies, separate supports on the free ends and offset brackets. The two idealized axes cannot share the same physical volume. Position roll motors behind the pitch drives. The 25 mm ankle height is tight. Check output-axis offsets, sole recesses, case screw access and wiring using the vendor drawing before manufacturing. Raise the ankle and recompute height if needed.
* Shoulders are at X ±54, Y +38, Z −8. Upper and lower links measure 47 and 45 between axes. Two [KST X06 V6.0](https://kstservos.com/collections/x-series/products/x06-v6-0-hv-micro-digital-metal-gear-glider-1-8kg-torque-servo-motor) drives give shoulder pitch and roll, and a third bends the elbow. Allow 20 × 7 × 16.6 and 6 g per drive plus horns. Stagger one drive into the upper arm. Use hard travel stops within the 120° servo range, padded hands and guarded pinch points. The hands have no powered grasp.

## Load and balance checks

The estimated weight is 8.18 N. At 9 V the [XC330 table](https://emanual.robotis.com/docs/en/dxl/x/xc330-t288/) gives 0.76 N·m stall torque and 0.61 A stall current. [ROBOTIS suggests](https://emanual.robotis.com/docs/en/reference/dxl-selection-guide/) roughly one fifth of stall torque for initial motor selection. Here that is 0.152 N·m. This is a screening value, with no guarantee of continuous torque at the proposed duty cycle.

* With a single foot supporting the entire weight, 0.152 N·m corresponds to an 18.6 mm moment arm. Lifting one foot from a centered stance would put the projected mass center 23 mm from the stance ankle, outside the 21 mm half-width of the sole. The ankle would need about 0.188 N·m. That transition is unsuitable.
* Before lifting, move the measured mass center **at least 15 mm toward the supporting foot** to bring the assumed lateral error down to 8 mm. That would need about 0.065 N·m at the ankle and leave 13 mm to the nearer side edge at the widest part of the sole. The rounded ends give less support. Keep the fore-aft offset small too. A tall phone and rear battery make the measured center particularly important.
* For a symmetric 30° knee bend, the knee is 45 × sin(15°) = 11.65 mm from the vertical line through the hip and ankle. An ideal single-support knee torque would be 0.095 N·m. Disturbances, acceleration, bracket offsets, shifted hips, servo backlash and leg self-weight can consume the difference. Evaluate loads through the full movement before attempting a step.
* The estimated 32 g of motors and mechanical parts in one arm would create 0.029 N·m at the shoulder even if concentrated 92 mm away. KST rates 0.040 N·m at 6 V. Reserve the remaining torque for friction, cables and acceleration. Use the arms for gestures only.
* Start with double support. Measure toe and heel loading, lateral balance, foot friction, joint tracking and temperatures with the overhead restraint. Test deliberate weight transfers before any foot lift. A visual walk cycle supplies no evidence of dynamic stability. No ankle or hip yaw drives are costed.

## Controls and power

| Component | Design input and purpose |
| --- | --- |
| [ROBOTIS OpenRB-150](https://emanual.robotis.com/docs/en/parts/controller/openrb-150/) | 66 × 25 mm, 13 g. Local motion loop and TTL half-duplex bus. Its DYNAMIXEL power path is limited to 3 A. |
| [Seeed XIAO ESP32S3](https://www.seeedstudio.com/XIAO-ESP32S3-p-5627.html) | 21 × 17.8 mm. Bluetooth LE bridge to the phone, with a wired serial link and a separate 5 V supply. Hold balance locally even if the radio drops. |
| [Adafruit LSM6DS3TR-C](https://www.adafruit.com/product/4503) | 25.3 × 17.8 × 4.6 mm, 1.7 g. Mount rigidly on the spine, calibrate orientation and use the accelerometer and gyro together. |
| [SparkFun force sensors](https://www.sparkfun.com/force-sensitive-resistor-small.html) | Two per foot under distributed toe and heel pads. The approximately 44 mm tails need strain relief. Use calibrated contact thresholds. This pair cannot resolve left-right pressure within a foot. |
| [Adafruit PCA9685](https://www.adafruit.com/product/815) | Bare board 62.5 × 25.4 × 3 mm and 5.5 g. Six channels for the arms. Power logic separately and buffer servo pulses where needed. |
| [LiperiAir 550 mAh 4S XT30](https://rcbattery.com/liperiair-550mah-4s-100c-14-8v-lipo-battery-with-xt30-plug.html) | 14.8 V nominal, 16.8 V full, 57 g. Provide a protected removable bay, correct balance charger, fuse, voltage monitor and independent accessible power cutoff. |

**Keep pack voltage off all motors and logic boards.** XC330-T288-T accepts 6.5–12 V. Even a full 3S LiPo would exceed its stated maximum. Feed parallel regulated branches from the battery.

1. A [Pololu D42V110F9](https://www.pololu.com/product/5676) supplies 9 V for legs and the OpenRB input. Ten simultaneous stalls imply 6.1 A. Provide separately protected power feeds to short motor groups, a common ground and a single appropriately terminated signal bus. Isolate the board's TTL power pins from external motor power to avoid backfeeding. Do not route motor current through the controller. Check wire, connector and regulator temperatures and returned braking energy.
2. A [Pololu D36V50F6](https://www.pololu.com/product/4092) supplies 6 V to the arm servos. Six at 0.22 A rated current need 1.32 A. A simultaneous stall is 3.48 A. Size the power distribution independently of PWM traces.
3. A [Pololu D24V10F5](https://www.pololu.com/product/2831) gives the Bluetooth bridge its own 5 V rail. Check USB isolation, logic levels, sensor loads and brownout recovery.

With a 4 W allowance for logic, simultaneous stalls total about 80 W downstream. At an illustrative 85% conversion efficiency and 13.2 V loaded pack, the battery would need 7.1 A. Set joint current, temperature and time limits well before a sustained stall. The pack holds 8.14 Wh nominal. If 75% is usable, a measured 20–40 W average would imply about 9–18 minutes. Actual consumption is unknown. Review [LiPo safety guidance](https://gensace.de/pages/lipo-battery-guide) and test on a current-limited supply with a support harness, clear feet and an operator at the cutoff before using battery power.
