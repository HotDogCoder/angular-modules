import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PostService } from '../../services/post/post.service';

@Component({
  selector: 'app-update',
  templateUrl: './update.component.html',
  styleUrls: ['./update.component.css']
})
export class UpdateComponent implements OnInit {
  id: number;
  loading = false;
  errMsj: string;

  myForm = new FormGroup({
    title: new FormControl('', [Validators.required]),
    body: new FormControl('', [Validators.required]),
    userId: new FormControl(null, [Validators.required]),
  });

  constructor(
    private postService: PostService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.postService.getPostById(this.id).subscribe(
      data => {
        this.myForm.patchValue({
          title: data.title,
          body: data.body,
          userId: data.userId
        });
      },
      err => {
        console.log(err);
        this.errMsj = err.error?.message || 'No se encontró el post';
      }
    );
  }

  get title() { return this.myForm.get('title'); }
  get body() { return this.myForm.get('body'); }
  get userId() { return this.myForm.get('userId'); }

  submitHandler(): void {
    this.loading = true;
    this.errMsj = null;
    const post = {
      id: this.id,
      ...this.myForm.value,
      userId: Number(this.myForm.value.userId)
    };

    this.postService.updatePost(post).subscribe(
      data => {
        console.log('post actualizado: ', data);
        this.loading = false;
        this.router.navigate(['../../index'], { relativeTo: this.route });
      },
      err => {
        console.log(err);
        this.loading = false;
        this.errMsj = err.error?.message || 'No se pudo actualizar el post';
      }
    );
  }

}
