function searchDestination() {

    let searchValue = document.getElementById("searchInput").value.toLowerCase().trim();

    let destination = document.getElementById(searchValue);

    if (destination) {
        destination.scrollIntoView({
            behavior: "smooth"
        });
    } else {
        alert("Destination not found! Please try Hunza, Skardu or Swat.");
    }

}
