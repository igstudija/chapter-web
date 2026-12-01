import { describe, expect, it } from 'vitest'
import { bySeniority } from '@/lib/buildSlides'

const member = (name: string, inaugurationDate: string | null, powerGroupLead = false) => ({
  name,
  inaugurationDate,
  powerGroupLead,
})

const order = (members: ReturnType<typeof member>[]) =>
  [...members].sort(bySeniority).map((m) => m.name)

describe('power group order', () => {
  it('puts the longest-standing member first', () => {
    expect(
      order([
        member('newest', '2025-09-01T00:00:00.000Z'),
        member('oldest', '2019-03-12T00:00:00.000Z'),
        member('middle', '2022-01-20T00:00:00.000Z'),
      ]),
    ).toEqual(['oldest', 'middle', 'newest'])
  })

  it('gives the group lead no place of their own', () => {
    expect(
      order([
        member('senior', '2018-05-01T00:00:00.000Z'),
        member('lead', '2023-02-01T00:00:00.000Z', true),
        member('junior', '2025-06-01T00:00:00.000Z'),
      ]),
    ).toEqual(['senior', 'lead', 'junior'])
  })

  it('puts members without an inauguration date last, in their incoming order', () => {
    expect(
      order([
        member('undated A', null),
        member('dated', '2024-04-01T00:00:00.000Z'),
        member('undated B', null),
      ]),
    ).toEqual(['dated', 'undated A', 'undated B'])
  })
})
