import { Component, signal, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeminiService, Message } from '../services/gemini.service';

@Component({
  selector: 'app-story-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './story-chat.component.html',
  styleUrls: ['./story-chat.component.scss']
})
export class StoryChatComponent {
  @ViewChild('chatBox') chatBox!: ElementRef;

  chatHistory = signal<Message[]>([]);
  displayMessages = signal<{ sender: 'user' | 'fairy', text: string }[]>([
    { sender: 'fairy', text: 'Bem-vinda ao Ateliê Borboletei! ✨🦋 Eu sou a Fada Contadora. Qual será nossa aventura de hoje?' }
  ]);

  userInput = '';
  loading = signal(false);

  constructor(private gemini: GeminiService) {}

  async send() {
    const text = this.userInput.trim();
    if (!text || this.loading()) return;

    this.userInput = '';
    this.displayMessages.update(prev => [...prev, { sender: 'user', text }]);
    this.loading.set(true);

    try {
      const response = await this.gemini.generateStory(this.chatHistory(), text);

      this.chatHistory.update(prev => [
        ...prev,
        { role: 'user', parts: [{ text }] },
        { role: 'model', parts: [{ text: response }] }
      ]);

      this.displayMessages.update(prev => [...prev, { sender: 'fairy', text: response }]);

      setTimeout(() => {
        if (this.chatBox) {
          this.chatBox.nativeElement.scrollTop = this.chatBox.nativeElement.scrollHeight;
        }
      }, 100);

    } finally {
      this.loading.set(false);
    }
  }
}