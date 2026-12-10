/// In-place big integer addition: `x[xstart..] += y`.
///
/// Starting at `xstart` lets callers add a shifted value without padding
/// `y` with leading zero limbs.
pub fn iadd_impl(x: &mut Vec<Limb>, y: &[Limb], xstart: usize) {
    // Make sure `x` is long enough to hold every limb of `y`.
    let needed = xstart + y.len();
    if x.len() < needed {
        x.resize(needed, 0);
    }

    let mut carry = false;
    for (xi, &yi) in x[xstart..].iter_mut().zip(y) {
        let (sum, overflow_a) = xi.overflowing_add(yi);
        let (sum, overflow_b) = sum.overflowing_add(carry as Limb);
        *xi = sum;
        carry = overflow_a || overflow_b;
    }

    // Ripple any remaining carry through the higher limbs.
    let mut index = needed;
    while carry {
        if index == x.len() {
            x.push(1);
            break;
        }

        let (sum, overflow) = x[index].overflowing_add(1);
        x[index] = sum;
        carry = overflow;
        index += 1;
    }
}
