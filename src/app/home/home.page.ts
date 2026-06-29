import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AndroidPermissions } from '@awesome-cordova-plugins/android-permissions/ngx';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonText
} from '@ionic/angular/standalone';

declare var bluetoothSerial: any;

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonText
  ]
})
export class HomePage {

  conectado = false;

  // Coloca aquí la MAC de tu ESP32
  direccionESP32 = "E8:6B:EA:D0:BC:DA";

  constructor(private androidPermissions: AndroidPermissions) { }

  conectar() {

  this.androidPermissions.requestPermissions([
    'android.permission.BLUETOOTH_CONNECT',
    'android.permission.BLUETOOTH_SCAN',
    'android.permission.ACCESS_FINE_LOCATION'
  ]).then(() => {

    bluetoothSerial.connect(

      this.direccionESP32,

      () => {
        this.conectado = true;
        alert("ESP32 conectado");
      },

      (error: any) => {
        console.log(error);
        alert("No se pudo conectar");
      }

    );

  }).catch(() => {

    alert("No se concedieron los permisos");

  });

}

  enviar(dato: string) {

    bluetoothSerial.write(
      dato,

      () => {
        console.log("Enviado:", dato);
      },

      (error: any) => {
        console.log(error);
        alert("Error al enviar");
      }

    );

  }

  desconectar() {

    bluetoothSerial.disconnect(
      () => {
        this.conectado = false;
        alert("Desconectado");
      },
      (error: any) => {
        console.log(error);
      }
    );

  }

}