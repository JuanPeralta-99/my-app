import axios from 'axios'

export const fetchHello = async () => {
  const res = await axios.get('/api/hello')   // ruta relativa -> nginx /api -> backend
  return res.data
}
