import {describe,expect,it} from 'vitest'
import {ApiError,accuracyLabel,canQueue,payloadBytes,validOptionalNumber} from './api'
import en from './locales/en.json'
import ms from './locales/ms.json'
import zh from './locales/zh.json'
import ta from './locales/ta.json'
describe('caller contracts',()=>{
 it('has the same translated keys for essential interface text',()=>{
  for(const language of [ms,zh,ta]){expect(Object.keys(language).sort()).toEqual(Object.keys(en).sort());expect(Object.values(language).every(value=>value.trim())).toBe(true)}
 })
 it('counts UTF-8 bytes',()=>{expect(payloadBytes('水')).toBe(5);expect(payloadBytes({text:'水'.repeat(400)})).toBeGreaterThan(1024)})
 it('queues only transient failures',()=>{
  expect(canQueue(new ApiError(503,'temporarily unavailable'))).toBe(true)
  expect(canQueue(new TypeError('network unavailable'))).toBe(true)
  expect(canQueue(new ApiError(422,'invalid report'))).toBe(false)
  expect(canQueue(new ApiError(409,'idempotency conflict'))).toBe(false)
 })
 it('preserves zero and formatted uncertainty',()=>{expect(accuracyLabel(0)).toBe('±0 m');expect(accuracyLabel()).toBe('Unknown');expect(validOptionalNumber('0',100)).toBe(true);expect(validOptionalNumber('101',100)).toBe(false);expect(validOptionalNumber('1.5',100)).toBe(false)})
})
