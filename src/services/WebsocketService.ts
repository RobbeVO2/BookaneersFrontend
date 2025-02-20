import { Injectable } from '@angular/core';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class WebsocketService {
  private socket$: WebSocketSubject<any>;

  constructor(private router: Router) {
    this.socket$ = webSocket('ws://localhost:4200');

    this.socket$.subscribe(message => {
      if (message.type === 'navigate') {
        const currentRoute = this.router.url;

        if (currentRoute === message.fromRoute && message.clearCondition) {
          this.router.navigate([message.route]);
        }
      }
    });
  }

  emitNavigation(fromRoute: string, toRoute: string, clearCondition: boolean = true) {
    this.socket$.next({ type: 'navigate', fromRoute, route: toRoute, clearCondition });
  }
}
