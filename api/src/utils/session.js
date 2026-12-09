export function startUserSession(req, user) {
    return new Promise((resolve, reject) => {
        req.session.regenerate((error) => {
            if (error) {
                return reject(error);
            }

            req.session.userId = user._id.toString();

            req.session.save((error) => {
                if (error) {
                    return reject(error);
                }

                resolve();
            });
        });
    });
}

export function endUserSession(req) {
    return new Promise((resolve, reject) => {
        req.session.destroy((error) => {
            if (error) {
                return reject(error);
            }

            resolve();
        });
    });
}