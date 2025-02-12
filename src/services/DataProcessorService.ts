import {Observable, of} from 'rxjs';
import {catchError, map, startWith} from 'rxjs/operators';

export function processData(observable: Observable<any>) {
  return observable.pipe(
    startWith({ isLoading: true, data: null, error: "" }),
    map((data) => ({ isLoading: false, data, error: "" })),
    catchError((error) => {
      const errorMessage : string = error?.error?.message || error?.message || error.toString();
      return of({ isLoading: false, data: null, error: errorMessage });
    })
  );
}
