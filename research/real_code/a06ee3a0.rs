fn karatsuba_mul(x: &[Limb], y: &[Limb]) -> Vec<Limb> {
    if y.len() <= KARATSUBA_CUTOFF {
        // Bottom-out to long division for small cases.
        long_mul(x, y)
    } else if x.len() < y.len() / 2 {
        karatsuba_uneven_mul(x, y)
    } else {
        // Do our 3 multiplications.
        let m = y.len() / 2;
        let (xl, xh) = karatsuba_split(x, m);
        let (yl, yh) = karatsuba_split(y, m);
        let sumx = add(xl, xh);
        let sumy = add(yl, yh);
        let z0 = karatsuba_mul(xl, yl);
        let mut z1 = karatsuba_mul(&sumx, &sumy);
        let z2 = karatsuba_mul(xh, yh);
        // Properly scale z1, which is `z1 - z2 - zo`.
        isub(&mut z1, &z2);
        isub(&mut z1, &z0);

        // Create our result, which is equal to, in little-endian order:
        // [z0, z1 - z2 - z0, z2]
        //  z1 must be shifted m digits (2^(32m)) over.
        //  z2 must be shifted 2*m digits (2^(64m)) over.
        let len = z0.len().max(m + z1.len()).max(2 * m + z2.len());
        let mut result = z0;
        result.reserve_exact(len - result.len());
        iadd_impl(&mut result, &z1, m);
        iadd_impl(&mut result, &z2, 2 * m);

        result
    }
}
