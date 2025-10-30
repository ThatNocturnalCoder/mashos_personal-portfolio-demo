<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Petal Tray - Symmetrical, Curvy, Centered</title>
  <style>
    body {
      margin: 0;
      background: #f6f6f6;
      font-family: 'Segoe UI', sans-serif;
    }

    /* Invisible hover area at top */
    .hover-zone {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 40px;
      z-index: 10;
    }

    /* Tray wrapper centered, limited by 4cm margins on both sides */
    .tray-wrapper {
      position: fixed;
      top: 0;
      left: 50%;
      width: calc(100vw - 8cm); /* 4cm on both sides */
      height: 70vh;
      transform: translate(-50%, -100%);
      transition: transform 0.6s ease-in-out;
      z-index: 9;
      pointer-events: none;
    }

    .hover-zone:hover + .tray-wrapper {
      transform: translate(-50%, 0);
    }

    .tray-svg {
      width: 100%;
      height: 100%;
      display: block;
    }

    .tray-text {
      position: fixed;
      top: 100px;
      width: 100%;
      text-align: center;
      font-size: 1.5rem;
      color: #333;
      z-index: 11;
      pointer-events: none;
    }

    .main-content {
      padding: 100px 40px;
      text-align: center;
      z-index: 1;
    }
  </style>
</head>
<body>
  <div class="hover-zone"></div>

  <!-- Beautiful petal tray, properly upright and curvy -->
  <div class="tray-wrapper">
    <svg class="tray-svg" viewBox="0 0 1440 700" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
      <path d="
        M0,0 
        C240,200 480,500 720,300 
        C960,100 1200,500 1440,0 
        Z
      " fill="white" stroke="#ddd" stroke-width="1" />
    </svg>
  </div>
</body>
</html>