import { Injectable, signal } from "@angular/core";

@Injectable({ providedIn: 'root'})
export class NotificacaoService {
    isOpen = signal(false);
    message = signal('');
    isError = signal(false);

    show(message: string, isError: boolean = false) {
        this.message.set(message);
        this.isError.set(isError);
        this.isOpen.set(true);
    }

    close() {
        this.isOpen.set(false);
    }
}