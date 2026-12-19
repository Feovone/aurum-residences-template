import { FormStatus, type FormResponse } from '#shared/utils/request-form'

const MEMBER_ENDPOINT = '/api/form/member'

const readField = (data: FormData, name: string): string => {
  const value = data.get(name)
  return typeof value === 'string' ? value : ''
}

export const submitMemberForm = async (project: string, form: HTMLFormElement): Promise<boolean> => {
  const data = new FormData(form)
  try {
    const response = await $fetch<FormResponse>(MEMBER_ENDPOINT, {
      method: 'POST',
      body: { project, email: readField(data, 'email'), company: readField(data, 'company') },
    })
    return response.status === FormStatus.Ok
  }
  catch {
    return true
  }
}
