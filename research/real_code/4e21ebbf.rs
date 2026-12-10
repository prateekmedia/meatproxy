fn test_split_for_merge() {
    fn check(left: &[u32], right: &[u32]) {
        let (l, r) = split_for_merge(left, right, &|&a, &b| a < b);
        assert!(left[..l]
            .iter()
            .all(|&x| right[r..].iter().all(|&y| x <= y)));
        assert!(right[..r].iter().all(|&x| left[l..].iter().all(|&y| x < y)));
    }

    check(&[1, 2, 2, 2, 2, 3], &[1, 2, 2, 2, 2, 3]);
    check(&[1, 2, 2, 2, 2, 3], &[]);
    check(&[], &[1, 2, 2, 2, 2, 3]);

    let ref mut rng = thread_rng();

    for _ in 0..100 {
        let limit: u32 = rng.gen_range(1..21);
        let left_len: usize = rng.gen_range(0..20);
        let right_len: usize = rng.gen_range(0..20);

        let mut left = rng
            .sample_iter(&Uniform::new(0, limit))
            .take(left_len)
            .collect::<Vec<_>>();
        let mut right = rng
            .sample_iter(&Uniform::new(0, limit))
            .take(right_len)
            .collect::<Vec<_>>();

        left.sort();
        right.sort();
        check(&left, &right);
    }
}
