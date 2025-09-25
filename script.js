function navigate() {
    const command = document.getElementById("command").value.toLowerCase();
    const sections = ["solutions", "work", "team", "blog", "contact"];
  
    if (sections.includes(command)) {
      alert("Opening " + command + " section...");
      // En el futuro acá podemos abrir una nueva página o mostrar contenido dinámico
    } else {
      alert("Section not found. Try: Solutions, Work, Team, Blog, Contact");
    }
  }
  