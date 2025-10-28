import axios from 'axios'

export const api = axios.create({
  baseURL: 'https://akmal-bc.karyakreasi.id/',
  headers: { 'Content-Type': 'application/json' }
})

export const getNama = (obj) =>
  obj?.name ?? obj?.nama ?? obj?.title ?? obj?.genre_name ?? ''

export const getId = (obj) =>
  obj?.id ?? obj?._id ?? obj?.uuid ?? obj?.ID ?? obj?.Id ?? null

export const toArray = (res) => Array.isArray(res?.data) ? res.data : (res?.data?.data ?? [])
