import { Component } from '@angular/core';
import emailjs from 'emailjs-com';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css'],
})
export class Contact {

  sendEmail(form: NgForm) {
    if (form.valid) {
      emailjs.send(
        'service_syq0wpp',    
        'template_rzvrwak',   
        form.value,           
        '-qvAXHT-a42385Vhz'   
      ).then(
        (result) => {
          console.log('Correo enviado:', result.text);
          alert('¡Correo enviado con éxito!');
          form.reset();
        },
        (error) => {
          console.error('Error al enviar correo:', error.text);
          alert('Error al enviar el correo.');
        }
      );
    } else {
      alert('Por favor, completa todos los campos correctamente.');
    }
  }
}