import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [CommonModule,FormsModule ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  currentIndex = 0;

  cards = [
    {
      img: 'assets/images/dialog1.png',
      title: 'You Need Trusted IT Support',
      desc: `If your business relies heavily on technology and can't afford downtime or disruptions, you are at the perfect place. We provide spontaneous monitoring, proactive maintenance for timely resolution of costly interruptions.`
    },
    {
      img: 'assets/images/training.png',
      title: 'You Want Cost-effective Solutions',
      desc: `If you're a growing business with fluctuating IT needs, we offer scalable and customizable solutions tailored to your requirements. Our flexible approach ensures you get the right resources and services without overpaying.`
    },
    {
      img: 'assets/images/ux.png',
      title: 'You Value Data Protection',
      desc: `Cyber threats are part of today's digital landscape which can be devastating. If you prioritize the security of your systems and sensitive information, our robust cybersecurity measures are the best solution. We offer regular risk assessments, and complete data backup for your safety.   `
    },
    {
      img: 'assets/images/light.png',
      title: 'You Wish Future-Proof Strategy',
      desc: `If you want digital transformation, or implementing new technologies, trust our abilities. Our experienced consultants provide expert guidance for seamless integration to ensure smooth transition.`
    },
    {
      img: 'assets/images/handshake.png',
      title: 'You Admire Long-term Partnerships',
      desc: `We take time to understand your unique business requirements and develop tailored solutions. Our commitment to long-lasting relationships to ensure your IT needs are met with the utmost care and attention.`
    },

  ];

  technologies = [
  { name: 'HTML5', icon: 'assets/images/html.png' },
  { name: 'JavaScript', icon: 'assets/images/js.png' },
  { name: 'React', icon: 'assets/images/react.png' },
  { name: 'Angular', icon: 'assets/images/angular.png' },
  { name: '.NET', icon: 'assets/images/.net.png' },
  { name: 'Flutter', icon: 'assets/images/flutter.png' },
  { name: 'C++', icon: 'assets/images/c++.png' },
  { name: 'PrimeNG', icon: 'assets/images/primeng.png' },
  { name: 'SQL', icon: 'assets/images/sql.png' },
  { name: 'Android', icon: 'assets/images/android.png' },
  { name: 'Java', icon: 'assets/images/java.png' },
  { name: 'AWS', icon: 'assets/images/aws.png' },
  { name: 'Google Cloud', icon: 'assets/images/google.png' },
  { name: 'Canva', icon: 'assets/images/canva.png' },
  { name: 'Bootstrap', icon: 'assets/images/bootstrap.png' },
  { name: 'Figma', icon: 'assets/images/figma.png' },
  
];


  ngOnInit() {
  window.addEventListener('scroll', () => {
    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el: any) => {
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight - 100) {
        el.classList.add('active');
      }
    });
  });
}

  next() {
    if (this.currentIndex < (this.cards.length / 2) - 1) {
      this.currentIndex++;
    }
  }

  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }


  form = {
  firstName: '',
  lastName: '',
  phone: '',
  service: '',
  description: ''
};

sendWhatsApp(event: any) {
  event.preventDefault();

  const number = "923046828583"; // 👈 apna WhatsApp number (without +)

  const message = `
New Inquiry 🚀

Name: ${this.form.firstName} ${this.form.lastName}
Phone: ${this.form.phone}
Service: ${this.form.service}
Description: ${this.form.description}
`;

  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  window.open(url, '_blank');
}
}
