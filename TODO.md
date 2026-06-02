# TODO - Make Login & Register Work

- [ ] Update `backend-project/server.js`
  - [ ] Add `POST /login` endpoint compatible with frontend payload `{ username, password }`
  - [ ] Add `POST /register` endpoint compatible with frontend payload `{ username, password }`
  - [ ] Ensure consistent JSON response shape for frontend
- [ ] Update `frontend-project/src/Pages/Login.jsx`
  - [ ] Send payload `{ name, password }` (or align backend to `{ username, password }`)
  - [ ] Read backend response correctly and navigate on success
- [ ] Test
  - [ ] Start backend and frontend
  - [ ] Verify register creates user in `EPMS.users`
  - [ ] Verify login authenticates correct user

