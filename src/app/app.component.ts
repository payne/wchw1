import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, GridReadyEvent, GridApi, RowSelectionOptions } from 'ag-grid-community';
import { Subscription } from 'rxjs';

import { AuthService } from './services/auth.service';
import { DataService, DataItem } from './services/data.service';
import { ItemDialogComponent, ItemDialogData } from './components/item-dialog/item-dialog.component';
import { ConfirmDialogComponent } from './components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatDialogModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    AgGridAngular
  ],
  template: `
    <mat-toolbar color="primary">
      <span>Data Grid App</span>
      <span class="spacer"></span>
      @if (user) {
        <div class="user-info">
          @if (user.photoURL) {
            <img [src]="user.photoURL" [alt]="user.displayName" class="user-avatar">
          }
          <span>{{ user.displayName }}</span>
          <button mat-icon-button [matMenuTriggerFor]="userMenu">
            <mat-icon>arrow_drop_down</mat-icon>
          </button>
          <mat-menu #userMenu="matMenu">
            <button mat-menu-item (click)="signOut()">
              <mat-icon>logout</mat-icon>
              <span>Sign Out</span>
            </button>
          </mat-menu>
        </div>
      }
    </mat-toolbar>

    <div class="container">
      @if (loading) {
        <div class="login-container">
          <mat-spinner></mat-spinner>
        </div>
      } @else if (!user) {
        <div class="login-container">
          <h2>Welcome to Data Grid App</h2>
          <p>Sign in to manage your data</p>
          <button mat-raised-button color="primary" (click)="signInWithGoogle()">
            <mat-icon>login</mat-icon>
            Sign in with Google
          </button>
        </div>
      } @else {
        <div class="action-buttons">
          <button mat-raised-button color="primary" (click)="addItem()">
            <mat-icon>add</mat-icon>
            Add Item
          </button>
          <button mat-raised-button color="accent" (click)="editItem()" [disabled]="!selectedItem">
            <mat-icon>edit</mat-icon>
            Edit
          </button>
          <button mat-raised-button color="warn" (click)="deleteItem()" [disabled]="!selectedItem">
            <mat-icon>delete</mat-icon>
            Delete
          </button>
          <button mat-button (click)="refreshData()">
            <mat-icon>refresh</mat-icon>
            Refresh
          </button>
        </div>

        <div class="grid-container">
          <ag-grid-angular
            class="ag-theme-material"
            style="width: 100%; height: 100%;"
            [rowData]="items"
            [columnDefs]="columnDefs"
            [defaultColDef]="defaultColDef"
            [rowSelection]="rowSelection"
            [animateRows]="true"
            [pagination]="true"
            [paginationPageSize]="20"
            (gridReady)="onGridReady($event)"
            (selectionChanged)="onSelectionChanged()">
          </ag-grid-angular>
        </div>
      }
    </div>
  `,
  styles: [`
    .spacer { flex: 1 1 auto; }
    .user-info {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .user-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
    }
    .container {
      padding: 16px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .login-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: calc(100vh - 128px);
      text-align: center;
    }
    .action-buttons {
      display: flex;
      gap: 8px;
      margin-bottom: 16px;
      flex-wrap: wrap;
    }
    .grid-container {
      height: calc(100vh - 200px);
      min-height: 400px;
    }
  `]
})
export class AppComponent implements OnInit, OnDestroy {
  private authService = inject(AuthService);
  private dataService = inject(DataService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  private subscriptions = new Subscription();
  private gridApi?: GridApi;

  user: any = null;
  loading = true;
  items: DataItem[] = [];
  selectedItem: DataItem | null = null;

  columnDefs: ColDef[] = [
    { field: 'name', headerName: 'Name', flex: 1, minWidth: 150 },
    { field: 'description', headerName: 'Description', flex: 2, minWidth: 200 },
    { field: 'status', headerName: 'Status', width: 120 },
    {
      field: 'createdAt',
      headerName: 'Created',
      width: 180,
      valueFormatter: (params) => this.formatDate(params.value)
    },
    {
      field: 'updatedAt',
      headerName: 'Updated',
      width: 180,
      valueFormatter: (params) => this.formatDate(params.value)
    }
  ];

  defaultColDef: ColDef = {
    sortable: true,
    filter: true,
    resizable: true
  };

  rowSelection: RowSelectionOptions = {
    mode: 'singleRow',
    checkboxes: false,
    enableClickSelection: true
  };

  ngOnInit(): void {
    this.subscriptions.add(
      this.authService.user$.subscribe(user => {
        this.user = user;
        this.loading = false;
        if (!user) {
          this.items = [];
        }
      })
    );

    this.subscriptions.add(
      this.dataService.getItems().subscribe(items => {
        this.items = items;
        this.selectedItem = null;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  onGridReady(params: GridReadyEvent): void {
    this.gridApi = params.api;
  }

  onSelectionChanged(): void {
    if (this.gridApi) {
      const selectedRows = this.gridApi.getSelectedRows();
      this.selectedItem = selectedRows.length > 0 ? selectedRows[0] : null;
    }
  }

  async signInWithGoogle(): Promise<void> {
    try {
      await this.authService.signInWithGoogle();
    } catch (error: any) {
      this.snackBar.open('Sign in failed: ' + error.message, 'Close', { duration: 5000 });
    }
  }

  async signOut(): Promise<void> {
    try {
      await this.authService.signOut();
    } catch (error: any) {
      this.snackBar.open('Sign out failed: ' + error.message, 'Close', { duration: 5000 });
    }
  }

  addItem(): void {
    const dialogRef = this.dialog.open(ItemDialogComponent, {
      width: '400px',
      data: { mode: 'add' } as ItemDialogData
    });

    dialogRef.afterClosed().subscribe(async result => {
      if (result) {
        try {
          await this.dataService.addItem(result);
          this.snackBar.open('Item added successfully', 'Close', { duration: 3000 });
        } catch (error: any) {
          this.snackBar.open('Failed to add item: ' + error.message, 'Close', { duration: 5000 });
        }
      }
    });
  }

  editItem(): void {
    if (!this.selectedItem) return;

    const dialogRef = this.dialog.open(ItemDialogComponent, {
      width: '400px',
      data: { mode: 'edit', item: this.selectedItem } as ItemDialogData
    });

    dialogRef.afterClosed().subscribe(async result => {
      if (result && this.selectedItem?.id) {
        try {
          await this.dataService.updateItem(this.selectedItem.id, result);
          this.snackBar.open('Item updated successfully', 'Close', { duration: 3000 });
        } catch (error: any) {
          this.snackBar.open('Failed to update item: ' + error.message, 'Close', { duration: 5000 });
        }
      }
    });
  }

  deleteItem(): void {
    if (!this.selectedItem) return;

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '350px',
      data: {
        title: 'Delete Item',
        message: `Are you sure you want to delete "${this.selectedItem.name}"?`
      }
    });

    dialogRef.afterClosed().subscribe(async result => {
      if (result && this.selectedItem?.id) {
        try {
          await this.dataService.deleteItem(this.selectedItem.id);
          this.snackBar.open('Item deleted successfully', 'Close', { duration: 3000 });
        } catch (error: any) {
          this.snackBar.open('Failed to delete item: ' + error.message, 'Close', { duration: 5000 });
        }
      }
    });
  }

  refreshData(): void {
    if (this.user) {
      this.snackBar.open('Data refreshed', 'Close', { duration: 2000 });
    }
  }

  private formatDate(timestamp: number): string {
    if (!timestamp) return '';
    return new Date(timestamp).toLocaleString();
  }
}
