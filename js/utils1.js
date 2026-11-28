export function isValidUsername(username) {
    const regex = /^(?!-)(?!.*-$)[a-zA-Z0-9-]{1,39}$/;
    return regex.test(username);
}