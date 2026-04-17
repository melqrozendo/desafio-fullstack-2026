import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, signal } from '@angular/core';

@Component({
  selector: 'app-image-upload',
  imports: [CommonModule],
  templateUrl: './image-upload.html',
  styleUrl: './image-upload.scss',
})
export class ImageUpload {
  // Definindo o canal de saída do file
  @Output() onImagesChanged = new EventEmitter<File[]>();
  // Definindo o estado do file
  public selectedImages = signal<{file: File, preview: string}[]>([]);

  onFileSelected(event: any) {
    const files: FileList = event.target.files;
    const currentCount = this.selectedImages().length;

    // Teste para previnir memoria: Pega apenas o que falta para completar 3
    const filesArray = Array.from(files).slice(0, 3 - currentCount);

    filesArray.forEach(file => {
      if (file.type === 'image/png') {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          this.selectedImages.update(prev => [...prev, { file, preview: e.target.result }]);
          this.emitFiles();
        };
        reader.readAsDataURL(file);
      }
    });
  }

  removeImage(index: number) {
    this.selectedImages.update(prev => prev.filter((_, i) => i !== index));
    this.emitFiles();
  }

  private emitFiles() {
    this.onImagesChanged.emit(this.selectedImages().map(i => i.file));
  }
}
