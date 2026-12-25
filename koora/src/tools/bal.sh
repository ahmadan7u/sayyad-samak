# توازن كل المستويات: bash bal.sh N
cd /home/user/koora/tools; bash mk.sh; N=${1:-10}
for d in 0 1 2 3; do node th.mjs $d solo $N > /tmp/b$d & done; wait
node th.mjs 1 coop $N > /tmp/b4 & node th.mjs 1 vs $N > /tmp/b5 & node th.mjs 2 cup $N > /tmp/b6 & wait; for i in 0 1 2 3 4 5 6; do head -3 /tmp/b$i; done
