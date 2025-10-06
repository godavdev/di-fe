import { API_URL } from "../shared/api-url"
import { JwtPayload } from "./jwt-payload"

export const authService = {
  signup: async (data: { email: string; password: string; name: string }) => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
    if (!response.ok) {
      return { ok: false }
    }
    return { ok: true }
  },

  signin: async (data: { email: string; password: string }) => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
    if (!response.ok) {
      return { ok: false }
    }
    const json: { access_token: string } = await response.json()
    localStorage.setItem("token", json.access_token)
    return { ok: true }
  },

  getProfile: async () => {
    const token = localStorage.getItem("token")
    const response = await fetch(`${API_URL}/auth/profile`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    if (!response.ok) {
      localStorage.removeItem("token")
      
      return { ok: false }
    }
    const json: JwtPayload = await response.json()
    return { ok: true, profile: json }
  },
}
