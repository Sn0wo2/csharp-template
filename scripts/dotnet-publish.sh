set -eu

[[ $1 == -Dtarget=* && $2 == -p && -n $3 ]] || exit 1
IFS=- read -r arch os abi <<< "${1#-Dtarget=}"
case "$arch" in
	x86_64) arch=x64 ;;
	aarch64) arch=arm64 ;;
	*) exit 1 ;;
esac
case "$os-$abi" in
	linux-musl*) os=linux-musl ;;
	linux-*) os=linux ;;
	macos-*) os=osx ;;
	windows-*) os=win ;;
	*) exit 1 ;;
esac

exec dotnet publish src/CSharpTemplate -r "$os-$arch" --self-contained \
	-p:PublishSingleFile=true -p:PublishTrimmed=true -p:DebugType=embedded \
	-o "$3/bin" --artifacts-path "$3/artifacts" "${@:4}"
