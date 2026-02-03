import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonItem,
  IonInput,
  IonButton,
  IonText,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonList,
  IonLabel,
  IonIcon,
  AlertController
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { trash, create } from 'ionicons/icons';

import { DataMahasiswaService } from '../services/data-mahasiswa';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonItem,
    IonInput,
    IonButton,
    IonText,
    IonSelect,
    IonSelectOption,
    IonTextarea,
    IonList,
    IonLabel,
    IonIcon
  ]
})
export class HomePage {

  formMahasiswa!: FormGroup;
  dataMahasiswa: any[] = [];

  constructor(
    private fb: FormBuilder,
    private dataService: DataMahasiswaService,
    private alertCtrl: AlertController
  ) {
    // ⭐ REGISTER ICON (WAJIB biar muncul)
    addIcons({ trash, create });

    this.formMahasiswa = this.fb.group({
      nama: ['', Validators.required],
      nim: ['', Validators.required],
      jurusan: ['', Validators.required],
      email: ['', Validators.required],
      alamat: ['', Validators.required]
    });
  }

  async ionViewWillEnter() {
    this.loadData();
  }

  async loadData() {
    this.dataMahasiswa = await this.dataService.getData();
  }

  async simpanData() {
    if (this.formMahasiswa.valid) {
      await this.dataService.tambahData(this.formMahasiswa.value);
      this.formMahasiswa.reset();
      this.loadData();
    }
  }

  // ===== HAPUS =====
  async hapusData(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Konfirmasi',
      message: 'Hapus data ini?',
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Hapus',
          handler: async () => {
            this.dataMahasiswa = await this.dataService.hapusData(id);
          }
        }
      ]
    });

    await alert.present();
  }

  // ===== EDIT =====
  async editData(mhs: any) {
    const alert = await this.alertCtrl.create({
      header: 'Edit Data',
      inputs: [
        { name: 'nama', value: mhs.nama, type: 'text' },
        { name: 'jurusan', value: mhs.jurusan, type: 'text' },
        { name: 'alamat', value: mhs.alamat, type: 'text' }
      ],
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Simpan',
          handler: async (data) => {
            const baru = { ...mhs, ...data };
            this.dataMahasiswa = await this.dataService.updateData(baru);
          }
        }
      ]
    });

    await alert.present();
  }
}
