import {Observable, of} from 'rxjs';
import {catchError, map, startWith} from 'rxjs/operators';

export function processData<T>(observable: Observable<T>) {
  return observable.pipe(
    startWith({ isLoading: true, content: null, error: "" } as any),
    map((data) => {
      if (data && typeof data === "object" && "isLoading" in data && "content" in data && "error" in data) {
        return data;
      }
      return {isLoading: false, content: data, error: ""};
    }),
    catchError((error) => {
      const errorMessage: string = error?.error?.message || error?.message || "An unknown error occurred";
      return of({ isLoading: false, content: null, error: errorMessage });
    })
  );
}


