import { apiConfig } from './api-config';

export async function scheduleCancel({ id }) {
  try {
    await fetch(`${apiConfig.baseURL}/schedules/${id}`, {
      method: 'delete',
    });

    alert('Cancelado com sucesso');
  } catch (error) {
    console.log(error);
  }
}
