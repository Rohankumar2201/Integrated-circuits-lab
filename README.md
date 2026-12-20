# Virtual Linear & Digital IC Applications Lab

A browser-based virtual lab for practising **Linear and Digital IC Applications** experiments at home before the physical lab session. It mirrors the real bench: a breadboard, a dual-channel DC supply, a function generator, a CRO (oscilloscope) and a Linear & Digital IC Trainer, all driven by a genuine circuit solver rather than fake waveforms.


## Features (Phase 1)

- **Breadboard** with click-to-wire placement
- **Components:** wire, resistor, capacitor, diode (A→K), µA741 op-amp, switch, LED, logic probe, clock
- **Digital ICs:** 7400, 7402, 7404, 7408, 7432, 7486, 74266, 7474
- **Power supply** with CH1 / CH2 and a common ground, plus the trainer's fixed and variable rails
- **Function generator** and **CRO** with a real oscilloscope graticule and on-screen measurements
- **MNA solver** (Modified Nodal Analysis) for the analog circuit, with a digital IC layer on top
- Dark graphite, technical-grid look inspired by real bench equipment


## Project structure

```
.
├── index.html   # markup and toolbar
├── style.css    # styling
├── script.js    # solver, components, digital ICs, scope, UI
├── LICENSE
└── README.md
```

## Disclaimer

This is a learning aid. The simulator approximates real components, so always verify results on the physical bench and follow your lab manual and instructor.

## Author

**T. S. Rohan Kumar**,
[GitHub](https://github.com/Rohankumar2201) · [LinkedIn](https://www.linkedin.com/in/rohankumar2201/)

## License

Released under the [MIT License](LICENSE).
