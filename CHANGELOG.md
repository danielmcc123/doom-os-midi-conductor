# Changelog

## 0.7.5.2 (13 December 2026)

### Fixed
- Samples with MIDI FX no longer carry on after the pattern stops. In 0.7.5 a sample on a pad with MIDI FX could play
  on after STOP (a loop kept going, GATE-off notes rang out to their end), and the leftover notes used up the SP's
  voices, so loops and one-shots dropped out. Every sample MIDI FX started is now cut when the pattern stops, as the
  SP cuts its own.
- A pad whose MIDI FX are all switched off now plays exactly as a pad with none. Before, the switched-off chain still
  took the pad's hits.
- A MIDI Instrument (a device's synth, GHOST, WRAITH or HAAR) now plays from the SP's own screens: hit its pad there
  and it plays C3, and in the SP's chromatic mode the pads play it as a keyboard. Before, it played only from DOOM OS.

### Changed
- STOP now stops MIDI FX's notes too: an Echo's repeats that were still to come are dropped and the one sounding ends.
  Before, the repeats played on after the pattern had stopped. A pad you play by hand while the pattern is stopped
  still echoes.
- A route's CC switch now only governs the CCs in its CC MAP. A CC you have not mapped, or any CC while the switch is
  off, reaches the SP as it would with no route at all. So a controller that shares a channel with a synth keeps
  moving the SP's bus effects (CC 16–19 and 80–83 on channels 1 to 5). Before, a device with a route kept all of its
  CCs from the SP unless a route to the SP had CC on.

## 0.7.5.1 (10 December 2026)

### Fixed
- SENDS now work on DOOM OS's own instruments (WAVE, FM and the rest, and the kits). In 0.7.5 their send dials turned and
  nothing was sent; samples and the built-in synths were not affected.

## 0.7.5 (10 December 2026)

Built on **DOOM OS 0.7.4 (build 651C)** for Roland firmware 5.52, like 0.7.4. Two more synths inside the SP, chords in a key
across the whole project, sends and bus routing for every track, and a sequencer that can play a track per MIDI channel.

### New
- **WRAITH, a second built-in synth:** Mutable Instruments' Plaits, 24 engines behind one set of dials, with GHOST's filter,
  envelopes and LFO, its own programs, and a QUALITY setting (FULL or ECO) to save processor.
- **HAAR, a third built-in synth:** granular. It plays a cloud of grains cut from one of your pads' samples, in stereo, up to
  six notes and 32 grains, with DIFFUSE and DRY. PICK SOURCE lights the pads that hold a sample.
- **The synths are on the DEVICES channel dial**, past channel 16: ALL, then GHOST, WRAITH and HAAR. Nothing needs waking.
  ROLL + REVERSE moves the settings screens to the next synth, and with pad 1, 2 or 3 goes straight to one.
- **Each project keeps its own synth sounds, pattern by pattern.** AUTO SAVE (SETUP), on to begin with, keeps a sound with its pattern as you
  change it; with it off, PERSIST PATCH CHANGES sets the pattern's starting sound.
- **CIRCLE, a new MIDI FX:** every note becomes a chord from a key, with one chord for the whole project, so a bass, a pad and
  an arp follow the same change. Chords and types from the pads, nine voicings, strum, 14 scales and a FREE mode,
  progressions (eight a project, 16 chords each), negative harmony, and a chord viewer on the circle of fifths.
- **STEPS, a new MIDI FX:** a step sequencer for one value, a synth's CC or a setting of another slot, with GLIDE.
- **SENDS:** every track, and each built-in synth, can send to BUS 1, BUS 2 and BUS 3 (the master effects). HOLD on DOOM OS's mixer
  opens it, or ROLL + HOLD from anywhere. ALL sets a master level for each send. The dials record into the pattern.
- **ROUTING:** RECORD SETTING on SENDS, or ROLL + RECORD SETTING from anywhere, draws how the buses are chained and lets you change it: TYPE A, TYPE B, each with
  SKIP (BUS 1 and BUS 2 go past the master effects), and TYPE A NO BUS 4. The SP's input can go into any bus, and MARK and
  REMAIN bring up each bus's effect on the SP's own screens.
- **Tracks by channel:** a route to the SP has TRACKS, links from a MIDI channel to a track, so a multi-channel sequencer or
  several keyboards each play their own track. A device can be on ALL channels. SP PADS sends a channel's notes to the SP's
  pads by note number, for drum sequencers.
- **Chords from a sample:** the notes Harmonize, CIRCLE and Arp add on a chromatic sample pad sound together on the one pad.
  DOOM OS instruments play pitched without chromatic mode.
- **From a controller:** a CC can be mapped to a track's sends and to ALL's, and a CC mapped to LEVEL, PAN, BUS, EQ or a send
  picks up the value before it takes over. A project holds 256 CC MAP mappings (64 before).
- **Copying carries the MIDI setup:** copying a project on the SP brings its devices, routes, MIDI FX, recorded moves and
  synth sounds; COPY of a pad takes the pad's MIDI FX, and EXCHANGE swaps them.
- **SCALE:** SNAP MAP (the white keys play the scale in order), and the whole-tone and gypsy scales.
- **SHIFT + VALUE** moves through a track's MIDI FX slots, and on the CHAIN page through the pattern's tracks.
- **MicroFreak** in the patcher's synth list.
- **Master effects per project:** the effects on BUS 3 and BUS 4, and their dial values, are saved with each project and
  come back when you load it. On a stock SP they are one setting for every project.
- **NEW PAD setting** in the DOOM OS settings tab, under MIDI CONDUCTOR: the bus a pad starts on when it gets a sample.
  **DRY** (the default) puts it on no bus; **BUS 1** is the SP's own behaviour.
- **Each pattern has its own MIDI FX and synth sounds.** Change an Arp or a synth's filter in one
  pattern and the others stay as they were. A pattern takes over what the one before it had the first time you go to it;
  projects from before play as they did.

### Changed
- **Recording dial moves:** a dial with nothing recorded records one pass of the pattern from your first turn, then plays
  back. Recording stays on: turn a dial that has moves to take it over while you turn. MARK + REC ends it.
- **SHIFT + DEL removes a MIDI FX.** A tap on DEL alone no longer does; on STEPS and progressions it deletes a step.
- **A new route to the SP starts with NOTES and CC on.** With CC off, the SP gets none of that device's CCs, the ones for its
  own bus effects included.
- **Screens keep up better while a busy pattern plays:** tracks that send nothing cost nothing, a sample's MIDI FX notes are
  started by the SP's own sample task, and the synths skip a wide-open filter. Chords on several sample pads at once are
  still heavy, as every note is one of the SP's voices: play fewer notes or resample the part to a pad.
- GHOST plays up to six notes. Its bus is set on DOOM OS's mixer, and its tracks show on the mixer's meters.
- A MIDI Instrument's LEVEL and PAN on DOOM OS's mixer go to its synth as CC 7 and CC 10 (a device's MIXER setting).
- CIRCLE keeps the notes two chords share sounding through a change.
- The SP's VOLUME works while our screens are up.
- **MIDI Controls is now called MIDI Performance Banks.** Nothing else about it changes: SHIFT + FX1..FX6, six banks of
  CTRL dials that send CC.

### Fixed
- Recording a keyboard onto a MIDI Instrument's track keeps every note as played, across the whole MIDI range, and DOOM OS's
  step editor reaches that range too.
- A sample played from a keyboard above C4 sounds, up to F#4, and records as played.
- A MIDI Instrument no longer drops off its pad after a moment's bad reading of the pad.
- An arp no longer keeps playing after you let go when two keys make the same notes.
- A note repeated on the next step is no longer cut short by the first one's note-off.
- Deleting a MIDI Instrument removes its MIDI FX too.
- A new project with nothing set on the MIDI side no longer comes up after a restart with another project's MIDI
  Instruments on its pads.

## 0.7.4 (16 November 2026)

Built on **DOOM OS 0.7.4 (build 651C)** for Roland firmware 5.52. MIDI Instruments now go with their pad when you COPY or
EXCHANGE it, and the MIDI SETTINGS menu shows which version you have.

### New
- **DOOM OS 0.7.4 underneath**, built into the patch as before: patch Roland's 5.52 file. Its own changes (CTRL dials that show
  the track's parameters, DEL + FX to clear one effect's automation, finer note lengths and many fixes) are in
  [DOOM OS's changelog](https://klangfeldlabs.com/doom-os/changelog/).
- **The version on the MIDI SETTINGS menu:** V0.7.4 at the right of its title bar. Give it when you report a problem.
- **Patcher:** the synth list is always shown, and the Arturia MiniFreak is in it (all 41 CCs on Arturia's chart).

### Fixed
- COPY and EXCHANGE didn't take a MIDI Instrument with the pad. A copy got the silent sample but no synth: it didn't light
  blue, play or open its MIDI INSTRUMENT page. Now a copy plays the same synth on the same channel, an exchange swaps the two
  pads, and a sample copied over a MIDI Instrument makes it a sample pad again. Whole banks too.
- MIDI Instruments get their silent sample on DOOM OS 0.7.4, which keeps its instruments in a new way.

## 0.7.3 (11 November 2026)

Built on **DOOM OS 0.7.3 (build 733D)** for Roland firmware 5.52, like 0.7.2. Fixes for MIDI Instruments and DOOM OS's own
instruments, and Loop Stretch after a Euclid.

### Changed
- **Loop Stretch with SOURCE CHAIN** stretches what the slots before it make: a Euclid's rhythm, an Echo's delays and an
  Arp's rate run in its stretched time, so Euclid then Loop Stretch plays the Euclid's notes, stretched. With SOURCE PAD it
  works as before.

### Fixed
- A new MIDI Instrument didn't get its silent sample on DOOM OS 0.7.3. The pad lit up but had no sample, so it couldn't be
  played from the pad, live or in chromatic mode; only the sequencer played it.
- DOOM OS instruments showed the kit name DOOM where a note belongs, for example OCT DOOM2 instead of OCT C2.

## 0.7.2 (7 November 2026)

Built on **DOOM OS 0.7.3 (build 733D)** for Roland firmware 5.52. MIDI FX gains an Arp with a HUMAN setting and Swing, and a
keyboard plays your MIDI FX wherever you play it.

### New
- **DOOM OS 0.7.3 underneath**, built into the patch as before: patch Roland's 5.52 file. MIDI Conductor 0.7.1 with
  DOOM OS 0.7.2 stays on the patcher page under **Show earlier versions**.
- **The Arp** is in MIDI FX. It plays held notes one at a time: a chord from Harmonize before it, a held step, or pads held
  down. RATE, MODE (UP, DOWN, UP-DN, DN-UP, ORDER, RANDOM, CHORD), OCTAVE, GATE, REPEAT, LATCH, and a RHYTHM: ALL, one of 22
  patterns, or a Euclidean rhythm of 2 to 16 steps with HITS of them played. While the pattern plays it keeps to the
  pattern's grid and starts from its top every time the pattern loops, and a step as long as the whole pattern keeps it
  going every bar. LATCH holds the notes you play; a pattern step's notes end with the step. It stops when the pattern
  stops.
- **HUMAN** on the Arp's third page: each note's velocity and length move a little, more as you turn it
  up. It isn't on the CC map.
- **Swing**, a new MIDI FX. While the pattern plays, every second 1/16 (or 1/8) comes later, from AMOUNT 50 (straight) to
  75. Put it last in the chain, so the notes an Arp, Euclid or Echo before it makes swing too.

### Changed
- **Loop Stretch** no longer has a REPEAT setting: switched on, it stretches. A slot saved with REPEAT OFF loads switched off.
- **Loop Stretch and Time Elastic with SOURCE CHAIN** take the slots before them too, so Harmonize then Loop Stretch
  stretches the chord.
- **PITCH/SPEED on DOOM OS's page** reaches DOOM OS when you let go of it, and not at all when you press another key with
  it. On the mixer, a tap opens the EQ as before, and the gear keys no longer open it.

### Fixed
- A keyboard routed to the SP only ran a sample track's or DOOM OS instrument's MIDI FX while rehearsing or recording. It
  runs them any time now, at the keyboard's pitch.
- A keyboard routed to a synth skipped a MIDI Instrument's MIDI FX until something was recorded on its track.
- The gear keys (PITCH/SPEED + PATTERN EDIT or PATTERN SELECT) did nothing on the MIDI FX screens.

## 0.7.1 (1 November 2026)

Built on **DOOM OS 0.7.2 (build 359C)** for Roland firmware 5.52, like 0.7.0. Better for running a rig of synths from the SP.

### New
- **Program changes per pattern.** Each pattern can switch devices 1 to 6 to a program of your choice, with a bank sent
  as MSB or LSB. They go out when play starts and when the pattern changes, and only to a synth whose program actually
  changes, so a synth that keeps its program isn't reset. Set them in **MIDI SETTINGS > PATTERN > PROGRAM CHANGES**.
- **MIDI CLOCK setting** in the DOOM OS settings tab, under MIDI CONDUCTOR. **FOLLOW** (the default) starts and stops
  your gear with the SP. With **ALWAYS** the clock never stops, so synths and loopers stay in time while the SP is
  stopped, and you start and stop your gear yourself:
  - **PITCH/SPEED + PATTERN EDIT** starts or stops your gear on its own: on the next bar while a pattern plays, straight
    away when the SP is stopped.
  - **PITCH/SPEED + PATTERN SELECT** starts or stops your gear together with the SP's pattern.
- **Pause the routes.** Hold **SHIFT + REMAIN** to stop everything coming in from your routed devices, and hold it again to
  bring the routes back. Use it when a synth that plays the SP should play only itself for a while.

### Changed
- The SP no longer sends a MIDI Start every time the pattern loops, so gear that follows its clock (a looper, a
  synth's sequencer) runs on instead of jumping back to its start.
- **MIDI SETTINGS > PATTERN** now has PROGRAM CHANGES and CLEAR AUTOMATION.

### Fixed
- MIDI Instrument notes could come out a note or two off (a C played as an A#) depending on the pad. Every pad now
  starts from C3.
- Euclid on a sample pad with GATE off kept playing after the pattern looped. Its rhythm now ends where the pattern
  loops and starts fresh when play starts again.
- The Euclid screen's step marker follows that track's own rhythm.

## 0.7.0 (30 October 2026)

Built on **DOOM OS 0.7.2 (build 359C)** for Roland firmware 5.52. The biggest release yet: MIDI Instruments, MIDI FX,
new device screens and a setup that belongs to each project.

### New
- **DOOM OS 0.7.2 underneath**, with its instrument switching on the fly.
- **MIDI Instruments.** Pick **MIDI** in DOOM OS's instrument picker and tap a pad: it plays your synth, gets a track in
  the pattern, lights blue, and has its own MIDI INSTRUMENT page to choose the synth or a raw channel. This replaces the
  PADS screen.
- **MIDI FX.** Six slots on every track, run in order: Harmonize, Echo, Scale, Chance, Randomize, Dispatch, Euclid,
  Loop Stretch, LFO, ENV and Time Elastic. Open them with **PITCH/SPEED + FX1..FX6**. The CHAIN page
  (**PITCH/SPEED + RECORD SETTING**) switches, reorders and removes effects, and sets each slot's SOURCE (the chain or the
  pad's own note) so Euclids can layer into polyrhythms.
- **MIDI FX on samples and DOOM OS instruments.** The same chains work on sample tracks and on DOOM OS's own instruments:
  repeats, rhythms, chance and, on chromatic pads, chords and scales.
- **Euclid TIE.** Euclid's GATE goes one past 100%: each hit rings until the next, which suits samples.
- **LFO and ENV** move a synth's controls, or the SP's mixer and MIDI FX settings, in time with the music. Pick the
  TARGET from a list with RECORD SETTING.
- **New DEVICES screens**: channel, name, CC names, INPUT ONLY and USAGE (what uses a device). **DEVICES.CSV** brings your
  synths in with their CC names and channels, and exports them again. The [patcher page](patcher.html#devices) makes one from the
  synths you pick.
- **The CC MAP**: map a controller's or a synth's dials to another synth, or to a track's mixer, MIDI FX and EQ, each with
  a range (backwards to invert).
- **GHOST** follows DOOM OS's mixer and EQ: level, pan, bus and EQ like a sample track.
- **Per project.** Devices, routes, CTRLs, MIDI Instruments and MIDI FX belong to each project. Deleting a project deletes
  its MIDI setup too.
- **MIDI Conductor settings** in the DOOM OS settings tab: START ANIM, PICKUP and CTRL VIEW (dials or bars).

### Changed
- **Synths aren't built into the firmware any more.** Pick them on the patcher page, download `DEVICES.CSV` and import it
  on the SP. Change them at any time without patching again.
- Recording dial moves is now **MARK + REC** (SHIFT + VALUE goes back to DOOM OS). Holding **MARK** catches a dial on
  MIDI Performance Banks, GHOST and MIDI FX.
- Setting a CTRL's synth and control on the MIDI Performance Banks page is **RECORD SETTING** (MARK is catch).
- MIDI SETTINGS (SHIFT + REMAIN) has DEVICES, ROUTES and PATTERN. Pads are set up as MIDI Instruments instead.
- Device pickers leave out devices with no channel and input-only devices.

### Coming from 0.6
Your devices, routes and CTRLs move into the first project the SP starts in. Pads you set on the old PADS screen are
cleared after a few seconds: make them again as MIDI Instruments (see the manual). The Arp is left out of MIDI FX in this
release while it is reworked.

## 0.6.5 and earlier

Alpha releases built on DOOM OS 0.6.x (0.6.5: DOOM OS 0.6.2-alpha, build 3824). They can still be patched from
**Earlier versions** on the [patcher](patcher.html#previous), and the 0.6.5 manual is kept at
[releases/0.6.5-alpha/manual.html](releases/0.6.5-alpha/manual.html).
