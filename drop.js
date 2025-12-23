let isOpen = false;

  function toggleDropdown() {
    let dropdown = document.getElementById("dropdown");
    let icon = document.getElementById("icon");
   

    if (isOpen) {
      dropdown.style.display = "none";
      icon.innerHTML = "-";
      isOpen = false;
      
    } else {
      dropdown.style.display = "block";
      icon.innerHTML = "+";
      isOpen = true;
    }
  }

  function selectOption(value) {
    document.getElementById("selected").innerHTML = value;
    document.getElementById("dropdown").style.display = "none";
    document.getElementById("icon").innerHTML = "+";
    
    isOpen = false;
  }