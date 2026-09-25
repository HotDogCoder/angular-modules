import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';
import { Post, PostRequest } from '../../interfaces/Post';
import { Observable } from 'rxjs/internal/Observable';
import { Page, PostPage } from 'src/app/core/interfaces/Page';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  private post: BehaviorSubject<PostRequest> = new BehaviorSubject<PostRequest>({
    id: 0,
    title: '',
    body: '',
    userId: 0,
  });
  public post$ = this.post.asObservable();

  setPost(post: Post){
    var merchantId = this.getProviderId();
    var postRequest: PostRequest = {
      id: post.id,
      title: post.title,
      body: post.body,
      userId: post.userId
    }
    this.post.next(postRequest);
  }

  setProviderId(providerId: number){
    sessionStorage.setItem('providerId', providerId.toString());
  }

  getProviderId(): number{
    return Number(sessionStorage.getItem('providerId'));
  }

  getPost(): PostRequest{
    //console.log("data data data",this.post.getValue())
    return this.post.getValue();
  }

  constructor(private httpClient: HttpClient) { }

  public listPost(
    page: number,pageSize: number,columnOrder: string
  ): Observable<PostPage> {
    let url = `http://localhost:3000/posts?$filter=page+eq+${page}+and+pageSize+eq+${pageSize}+and+columnOrder+eq+${columnOrder}`;
  

    return this.httpClient.get<PostPage>(url);
  }

  public getPostById(id: number): Observable<Post> {
    return this.httpClient.get<Post>(`http://localhost:3000/posts/${id}`);
  }

  public createPost(post: Omit<PostRequest, 'id'>): Observable<Post> {
    return this.httpClient.post<Post>(`http://localhost:3000/posts`, post);
  }

  public deletePost(id: number): Observable<Post> {
    return this.httpClient.delete<Post>(`http://localhost:3000/posts/${id}`);
  }

  public updatePost(post: PostRequest): Observable<Post> {
    return this.httpClient.put<Post>(`http://localhost:3000/posts/${post.id}`, post);
  }

}
