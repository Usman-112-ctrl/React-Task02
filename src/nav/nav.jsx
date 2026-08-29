```css
.navbar {
  width: 100%;
  height: 70px;
  padding: 0 8%;

  display: flex;
  align-items: center;
  justify-content: space-between;

  position: absolute;
  top: 0;
  left: 0;

  z-index: 100;
  color: #fff;
  box-sizing: border-box;
}

.logo {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  text-decoration: none;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 35px;
}

.nav-links a {
  color: #fff;
  text-decoration: none;
  font-size: 13px;
  transition: 0.3s ease;
}

.nav-links a:hover {
  color: #ddd;
}

.nav-links button {
  padding: 9px 18px;
  background: transparent;
  color: #fff;
  border: 1px solid #fff;
  border-radius: 20px;
  font-size: 11px;
  cursor: pointer;
  transition: 0.3s ease;
}

.nav-links button:hover {
  background: #fff;
  color: #000;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .navbar {
    padding: 0 5%;
  }

  .nav-links {
    gap: 15px;
  }

  .nav-links a {
    font-size: 11px;
  }

  .nav-links button {
    padding: 7px 13px;
    font-size: 10px;
  }
}
```
