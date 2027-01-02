# all text identifiers and image blobs over all remote branches
cd $REPO
git for-each-ref --format='%(refname)' refs/remotes/origin | grep -v HEAD > $WORK/refs.txt
: > $WORK/blobs.txt
while read r; do git ls-tree -r "$r" | awk -v r="$r" '{print $3"\t"$4"\t"r}' >> $WORK/blobs.txt; done < $WORK/refs.txt
