import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  sendWhatsApp() {
  const number = "923046828583"; // apna number

  const message = `Hello! I visited your website and want to inquire about your services.`;

  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  window.open(url, '_blank');
}
scrollToContact() {
  const element = document.getElementById('contact');
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}
scrollToServices() {
  const element = document.getElementById('services');
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}
scrollToAbout() {
  const element = document.getElementById('about');
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}
scrollToHome() {
  const element = document.getElementById('home');
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}
scrollToTechnologies() {
  const element = document.getElementById('technologies');
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}
}
