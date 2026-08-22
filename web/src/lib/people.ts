import type { Person, PersonId } from '@/lib/types'

export const PEOPLE: Record<PersonId, Person> = {
  maya: {
    id: 'maya',
    name: 'Maya',
    handle: 'maya',
    address: '0x0000000000000000000000000000000000000000',
    role: 'You',
  },
  arjun: {
    id: 'arjun',
    name: 'Arjun',
    handle: 'arjun',
    address: '0x0000000000000000000000000000000000000000',
    role: 'Friend',
  },
}

export const INITIAL_BALANCES = {
  maya: 248.5,
  arjun: 86.2,
}