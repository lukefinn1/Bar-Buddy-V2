import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App.jsx"

// window.storage polyfill using localStorage
window.storage = {
  async get(key) {
    try {
      const value = localStorage.getItem(key)
      if (value === null) throw new Error("Key not found: " + key)
      return { key, value, shared: false }
    } catch (e) {
      throw e
    }
  },
  async set(key, value, shared = false) {
    try {
      localStorage.setItem(key, value)
      return { key, value, shared }
    } catch (e) {
      return null
    }
  },
  async delete(key, shared = false) {
    try {
      localStorage.removeItem(key)
      return { key, deleted: true, shared }
    } catch (e) {
      return null
    }
  },
  async list(prefix = "", shared = false) {
    const keys = Object.keys(localStorage).filter(k => k.startsWith(prefix))
    return { keys, prefix, shared }
  },
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
