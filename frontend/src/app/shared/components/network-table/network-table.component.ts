import { Component, inject, OnInit } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatIcon } from '@angular/material/icon';
import { User } from '../../models/user.model';
import { AvatarComponent } from '../avatar/avatar.component';
import { Router } from '@angular/router';
import { HighlightDirective } from '../../directives/highlight-directive/highlight.directive';
import { TechIconsDirective } from '../../directives/tech-icons-direcitive/tech-icons.directive';
import { UserTableFacade } from '../../store/user-table/user-table.facade';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-network-table',
  imports: [MatTableModule, MatIcon, AvatarComponent, HighlightDirective, TechIconsDirective, MatProgressBarModule, AsyncPipe],
  templateUrl: './network-table.component.html',
  styleUrl: './network-table.component.scss',
})

export class NetworkTableComponent implements OnInit {
  public readonly displayedColumns: string[] = ['name', 'headline', 'location', 'connections'];
  public users: User[] = []
  public selectedUser: User | null = null;

  private readonly router = inject(Router)
  private readonly userTableFacade = inject(UserTableFacade);

  public readonly users$ = this.userTableFacade.usersTable$;
  public readonly loading$ = this.userTableFacade.loadingUsersTable$;
  public readonly error$ = this.userTableFacade.errorUsersTable$;

  ngOnInit(): void {
    this.userTableFacade.getUsersTable();
  }

  goToUserProfile(userId: number) {
    this.router.navigate(['/profile', userId])
  }
}
