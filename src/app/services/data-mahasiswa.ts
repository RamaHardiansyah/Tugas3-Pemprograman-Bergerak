import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class DataMahasiswaService {

  private KEY = 'data_mahasiswa_app';

  // ambil semua data
  async getData() {
    const { value } = await Preferences.get({ key: this.KEY });
    return value ? JSON.parse(value) : [];
  }

  // tambah data
  async tambahData(mahasiswa: any) {
    const dataLama = await this.getData();

    mahasiswa.id = Date.now();
    dataLama.push(mahasiswa);

    await Preferences.set({
      key: this.KEY,
      value: JSON.stringify(dataLama)
    });
  }

  // hapus data
  async hapusData(id: number) {
    const dataLama = await this.getData();

    const dataBaru = dataLama.filter((item: any) => item.id !== id);

    await Preferences.set({
      key: this.KEY,
      value: JSON.stringify(dataBaru)
    });

    return dataBaru;
  }

  // update data (edit)
  async updateData(dataBaru: any) {
    const dataLama = await this.getData();

    const index = dataLama.findIndex((item: any) => item.id === dataBaru.id);

    if (index !== -1) {
      dataLama[index] = dataBaru;
    }

    await Preferences.set({
      key: this.KEY,
      value: JSON.stringify(dataLama)
    });

    return dataLama;
  }
}
