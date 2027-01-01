// Statements for the full visits sim-821 to sim-826. Keys are written without their prefix and the place always
// comes from the evidence file, so a visit cannot name a section that was not recorded there.
import { w } from '../common/native.mjs'
import { publications } from './evidence.mjs'

export const say = (keys, row, basis = 'interpretation') => ({ text: w(row), basis, refs: keys.split(' ').map(k => ['p24' + k, publications['p24' + k].section]) })
export const med = (id, keys, name, rows) => ({ id, name: w(name), basis: 'interpretation', refs: keys.split(' ').map(k => ['p24' + k, publications['p24' + k].section]), rows: rows.map(([aspect, value, from = null]) => ({ aspect, value: w(value), from })) })
