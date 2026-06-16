import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy
} from '@angular/fire/firestore';
import { AuthService } from './auth.service';
import { Observable, of, switchMap } from 'rxjs';

export interface DataItem {
  id?: string;
  name: string;
  description: string;
  status: string;
  createdAt: number;
  updatedAt: number;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private firestore = inject(Firestore);
  private authService = inject(AuthService);

  getItems(): Observable<DataItem[]> {
    return this.authService.user$.pipe(
      switchMap(user => {
        if (!user) return of([]);
        const itemsRef = collection(this.firestore, `users/${user.uid}/items`);
        const q = query(itemsRef, orderBy('createdAt', 'desc'));
        return collectionData(q, { idField: 'id' }) as Observable<DataItem[]>;
      })
    );
  }

  async addItem(item: Omit<DataItem, 'id' | 'createdAt' | 'updatedAt'>): Promise<void> {
    const user = this.authService.getCurrentUser();
    if (!user) throw new Error('User not authenticated');

    const itemsRef = collection(this.firestore, `users/${user.uid}/items`);
    const now = Date.now();
    await addDoc(itemsRef, {
      ...item,
      createdAt: now,
      updatedAt: now
    });
  }

  async updateItem(id: string, item: Partial<DataItem>): Promise<void> {
    const user = this.authService.getCurrentUser();
    if (!user) throw new Error('User not authenticated');

    const itemRef = doc(this.firestore, `users/${user.uid}/items/${id}`);
    await updateDoc(itemRef, {
      ...item,
      updatedAt: Date.now()
    });
  }

  async deleteItem(id: string): Promise<void> {
    const user = this.authService.getCurrentUser();
    if (!user) throw new Error('User not authenticated');

    const itemRef = doc(this.firestore, `users/${user.uid}/items/${id}`);
    await deleteDoc(itemRef);
  }
}
