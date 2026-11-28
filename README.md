# Rubric Garden v4

Open `index.html` to use Rubric Garden. The app runs locally. Its binder reads images and videos from the `binder` folder next to the page.

## Restore the reference binder after cloning

The private Supabase project `rubric-garden-v4` has a bucket named `rubric-garden-assets`. Object paths mirror the app's local paths. The binder uses 202 full-size page images in `binder/f/`, 202 thumbnails in `binder/t/`, and 12 images, animations and videos in `binder/m/`. Git tracks the binder index in `binder/binder-data.js` and ignores the three media directories.

From the repository root, use an AWS CLI profile named `rubric-garden` configured with this project's Supabase Storage S3 credentials. The following command downloads the private files into the paths the app already uses.

```sh
aws s3 sync s3://rubric-garden-assets/binder/ ./binder/ --profile rubric-garden --region us-west-1 --endpoint-url https://qiwovnruxwxytuypfcvk.storage.supabase.co/storage/v1/s3
```

If you have the original v4 ZIP, extracting its three media directories into `binder/` also restores the binder for offline use.

[Open the private bucket](https://supabase.com/dashboard/project/qiwovnruxwxytuypfcvk/storage/files/buckets/rubric-garden-assets) · [Configure Supabase S3 access](https://supabase.com/docs/guides/storage/s3/authentication)
