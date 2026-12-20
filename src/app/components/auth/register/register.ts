import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { User } from '../../../models/users';
import { supabase } from '../../../supabase';

@Component({
  imports: [RouterLink, CommonModule, FormsModule],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  errorMessage: string = '';
  users: User[] = [];
  curentUsers: User = { id: 0, username: '', email: '', password: '' };
  async saveUsers() {
    const { data, error } = await supabase.auth.signUp({
      email: this.curentUsers.email,
      password: this.curentUsers.password,
    });
    if (data.user && data.user.identities && data.user.identities.length === 0) {
      this.errorMessage = "Maaf akun ini sudah terdaftar. Silahkan langsung login!";
      return;
    }
  }

}
