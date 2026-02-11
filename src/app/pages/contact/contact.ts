import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import emailjs from '@emailjs/browser';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact implements OnInit {

  contactoForm: FormGroup;
  enviado = false;
  enviando = false; // para deshabilitar el botón mientras envía

  constructor(private fb: FormBuilder) {
    this.contactoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      asunto: ['', Validators.required],
      mensaje: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit(): void {}

  submit() {
    if (this.contactoForm.invalid) {
      this.contactoForm.markAllAsTouched();
      return;
    }

    this.enviando = true;

    const templateParams = {
      from_name: this.contactoForm.value.nombre,
      from_email: this.contactoForm.value.email,
      subject: this.contactoForm.value.asunto,
      message: this.contactoForm.value.mensaje
    };

    emailjs.send(
      'service_syq0wpp',   // tu service ID EmailJS
      'template_rzvrwak',  // tu template ID EmailJS
      templateParams,
      '-qvAXHT-a42385Vhz' // tu public key EmailJS
    ).then(
      (response) => {
        console.log('Correo enviado!', response.status, response.text);
        this.enviado = true;
        this.contactoForm.reset();
        this.enviando = false;
      },
      (error) => {
        console.error('Error al enviar correo:', error);
        this.enviando = false;
      }
    );
  }
}
