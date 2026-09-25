import { Component, OnInit, ViewChild } from '@angular/core';
import { Chat } from 'src/app/features/chat/interfaces/Chat';
import { ChatService } from 'src/app/features/chat/services/chat.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Filtro } from 'src/app/features/chat/interfaces/Filtro';
import { Page, PostPage } from 'src/app/core/interfaces/Page';
import { PostService } from '../../services/post/post.service';

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css']
})
export class IndexComponent implements OnInit {
  @ViewChild(MatPaginator) paginator: MatPaginator;
  

  pages: PostPage = {
    content: [],
    pageable: null,
    last: false,
    totalPages: 0,
    totalElements: 0,
    size: 0,
    number: 0,
    sort: null,
    first: false,
    numberOfElements: 0,
    empty: false,
    currentPage: 1,
    pageCount: 0,
    pageSize: 0,
    rowCount: 0,
    results: []
  };

  filtro: Filtro = {
    body: 3,
    page: 0,
    pageSize: 1
  }

  constructor(
    private postService: PostService
  ) { }

  ngOnInit(): void {
    console.log('index ya cargó');
    this.cargarChats(0, 1);
    
  }

  displayedColumns: any[] = ['id','title','body', 'userId', 'acciones']

  PageEvent($event) {

    this.cargarChats($event.pageIndex,$event.pageSize);
    console.log($event);
  }

  cargarChats(page: number, pageSize: number): void {
    // this.filtro.body = 3;
    // this.filtro.page = filtro.page;
    // this.filtro.pageSize = filtro.pageSize;
    this.postService.listPost(3, page, 'asc').subscribe(
      data => {
        this.pages = data;
        console.log(this.pages);
      },
      err => {
        console.log(err);
      }
    );
  }


}
