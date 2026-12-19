import type { Component } from 'vue'
import {
  Baby, BookOpen, Briefcase, Car, Clapperboard, ConciergeBell, Dices, Dumbbell, Flame, Flower2, HouseWifi,
  PawPrint, Sailboat, ShieldCheck, Sparkles, Trees, Umbrella, UtensilsCrossed, WashingMachine, Wine,
  createLucideIcon,
} from 'lucide-vue-next'

const TennisBall = createLucideIcon('tennis-ball', [
  ['circle', { cx: '12', cy: '12', r: '10', key: '1mglay' }],
  ['path', { d: 'M2 12A10 10 0 0 0 12 2', key: 'pwfdk6' }],
  ['path', { d: 'M22 12a10 10 0 0 0-10 10', key: '1bzzsr' }],
])

const PersonSwimming = createLucideIcon('person-swimming', [
  ['path', { d: 'm11 10-4 5', key: 'z8x3iy' }],
  ['path', { d: 'M2 15q2.5 2 5 0t5 0 5 0 5 0', key: '2gtq7z' }],
  ['path', { d: 'M2 20q2.5 2 5 0t5 0 5 0 5 0', key: 'lrx93t' }],
  ['path', { d: 'M6 4s.17 4.706 5 6c.978.262 2.092.617 2.745 1C16.315 12.507 17 15 17 15', key: '8xy0cl' }],
  ['circle', { cx: '14.914', cy: '6.414', r: '1', fill: 'currentColor', key: '1rhe7u' }],
])

const PersonRunning = createLucideIcon('person-running', [
  ['path', { d: 'M14 21v-3.599a2 2 0 0 0-.857-1.64l-1.886-1.314a2 2 0 0 1-.74-2.317L12 8', key: 'aovzzp' }],
  ['path', { d: 'M19 11h-2.173a1 1 0 0 1-.835-.45L14.904 8.9a2 2 0 0 0-1.67-.9H9.597a2 2 0 0 0-1.485.66L6 11', key: 'wo6f4r' }],
  ['path', { d: 'M4 19h2.354a2 2 0 0 0 1.725-.988l.58-.988', key: '14toqz' }],
  ['circle', { cx: '13', cy: '4', r: '1', fill: 'currentColor', key: '6x9z2w' }],
])

const GolfBall = createLucideIcon('golf-ball', [
  ['circle', { cx: '12', cy: '12', r: '10', key: '1mglay' }],
  ['path', { d: 'M10 16h.01', key: '1bzywj' }],
  ['path', { d: 'M13 13h.01', key: 'rlo28' }],
  ['path', { d: 'M14 17h.01', key: 'otw2dv' }],
  ['path', { d: 'M16 10h.01', key: '1m94wz' }],
  ['path', { d: 'M17 14h.01', key: '7oqj8z' }],
])

const EighthNotes = createLucideIcon('eighth-notes', [
  ['path', { d: 'M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19', key: 'uy6ho8' }],
  ['circle', { cx: '18', cy: '16', r: '3', key: '1hluhg' }],
  ['circle', { cx: '6', cy: '19', r: '3', key: '1kj8tv' }],
])

export const AMENITY_ICONS: ReadonlyArray<readonly [RegExp, Component]> = [
  [/pet|dog/i, PawPrint],
  [/fitness|gym/i, Dumbbell],
  [/yoga|pilates|meditat/i, Flower2],
  [/kid|child|play/i, Baby],
  [/padel|tennis|squash|court/i, TennisBall],
  [/valet|parking|car/i, Car],
  [/concierge|reception|lobby/i, ConciergeBell],
  [/cinema|screen|movie/i, Clapperboard],
  [/spa|sauna|hammam|wellness/i, Sparkles],
  [/pool|swim/i, PersonSwimming],
  [/beach/i, Umbrella],
  [/marina|berth|yacht|boat/i, Sailboat],
  [/restaurant|dining|kitchen|chef/i, UtensilsCrossed],
  [/wine|bar|cellar/i, Wine],
  [/library|reading|book/i, BookOpen],
  [/garden|park|green|terrace/i, Trees],
  [/run|jog|track/i, PersonRunning],
  [/game|billiard|card/i, Dices],
  [/golf/i, GolfBall],
  [/bbq|grill/i, Flame],
  [/security|guard|safe/i, ShieldCheck],
  [/smart|home|automation/i, HouseWifi],
  [/music|piano|studio/i, EighthNotes],
  [/laundry|housekeep|valet service/i, WashingMachine],
  [/business|office|cowork|boardroom|meeting/i, Briefcase],
]

export const amenityIcon = (name: string): Component | undefined =>
  AMENITY_ICONS.find(([pattern]) => pattern.test(name))?.[1]
