import "../src/viteMatchers.js"

declare const value: unknown

// a direct call types void
expectTypeOf(expect(value).toMatchDreamModel(value)).toEqualTypeOf<void>()
expectTypeOf(expect(value).not.toBeWithin(1, 2)).toEqualTypeOf<void>()
// through .resolves, .rejects and expect.poll it is a Promise, which must be awaited
expectTypeOf(
  expect(Promise.resolve(value)).resolves.toMatchDreamModels([]),
).toEqualTypeOf<Promise<void>>()
expectTypeOf(
  expect(Promise.reject(new Error("rejected"))).rejects.toEqualCalendarDate(
    value,
  ),
).toEqualTypeOf<Promise<void>>()
expectTypeOf(expect.poll(() => value).toEqualDateTime(value)).toEqualTypeOf<
  Promise<void>
>()
// asymmetric negation (TS2339 with the old ExpectStatic/Assertion blocks)
expect({ a: 1 }).toEqual({ a: expect.not.toBeWithin(0.1, 5) })

// negative control: a direct call's result has no .pass
// @ts-expect-error void has no property 'pass'
void expect(value).toEqualClockTime(value).pass
