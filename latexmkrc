$biber = 'biber %O %B';

add_cus_dep('acn', 'acr', 0, 'run_makeglossaries');
add_cus_dep('slo', 'sls', 0, 'run_makeglossaries');
sub run_makeglossaries {
    use File::Basename;
    use Cwd;
    my ($base, $dir) = fileparse($_[0]);
    my $orig = cwd();
    chdir $dir;
    my $ret;
    if ($silent) { $ret = system('makeglossaries-lite', '-q', $base); }
    else         { $ret = system('makeglossaries-lite', $base); }
    chdir $orig;
    return $ret;
}
