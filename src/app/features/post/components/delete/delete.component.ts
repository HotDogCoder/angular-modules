import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Post } from '../../interfaces/Post';
import { PostService } from '../../services/post/post.service';

@Component({
  selector: 'app-delete',
  templateUrl: './delete.component.html',
  styleUrls: ['./delete.component.css']
})
export class DeleteComponent implements OnInit {
  post: Post;
  loading = false;
  errMsj: string;

  constructor(
    private postService: PostService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.postService.getPostById(id).subscribe(
      data => {
        this.post = data;
      },
      err => {
        console.log(err);
        this.errMsj = err.error?.message || 'No se encontró el post';
      }
    );
  }

  eliminar(): void {
    this.loading = true;
    this.errMsj = null;
    this.postService.deletePost(this.post.id).subscribe(
      data => {
        console.log('post eliminado: ', data);
        this.loading = false;
        this.router.navigate(['../../index'], { relativeTo: this.route });
      },
      err => {
        console.log(err);
        this.loading = false;
        this.errMsj = err.error?.message || 'No se pudo eliminar el post';
      }
    );
  }

}
