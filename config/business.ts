// All business facts live here. Values marked TODO_OWNER must be replaced before a production build.
export const business = {
  name: 'Rahguzar Rent a Car',
  registeredName: 'TODO_OWNER',
  ntn: 'TODO_OWNER',
  phone: 'TODO_OWNER',
  whatsapp: 'TODO_OWNER',
  email: 'TODO_OWNER',
  address: 'TODO_OWNER',
  emergencyNumber: 'TODO_OWNER',
  workingHours: 'TODO_OWNER',
  trust: {
    driversVetted: false,
    serviceEvery5000Km: false,
    tracker: false,
    replyWithin15Minutes: false,
  },
  social: {} as Record<string, string>,
} as const
