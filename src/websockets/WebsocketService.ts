import { Injectable } from '@angular/core';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class WebsocketService {
  private socket$: WebSocketSubject<any>;

  constructor(private router: Router) {
    this.socket$ = webSocket('ws://localhost:3000'); // Connect to WebSocket server

    // Listen for messages from WebSocket
    this.socket$.subscribe(message => {
      console.log('Received WebSocket message:', message);

      if (message.type === 'navigate') {
        const currentRoute = this.router.url;

        // Navigate only if the condition is met
        if (currentRoute === message.fromRoute && message.clearCondition) {
          this.router.navigate([message.route]);
        }
      }
    });
  }

  // Function to send navigation event
  emitNavigation(fromRoute: string, toRoute: string, clearCondition: boolean = true) {
    console.log('Sending navigation event:', { fromRoute, toRoute, clearCondition });
    this.socket$.next({ type: 'navigate', fromRoute, route: toRoute, clearCondition });
  }
}
